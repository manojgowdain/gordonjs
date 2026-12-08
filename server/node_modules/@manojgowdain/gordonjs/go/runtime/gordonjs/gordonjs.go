package gordonjs

import (
	stdjson "encoding/json"
	"strings"

	jsvalue "github.com/nnstd/gun/runtime/builtin"
	gunjson "github.com/nnstd/gun/runtime/builtin/json"
	nodehttp "github.com/nnstd/gun/runtime/http"
)

type route struct {
	method  string
	path    string
	handler *jsvalue.JSValue
}

var AsJSValue *jsvalue.JSValue

func init() {
	AsJSValue = jsvalue.ObjectFrom(
		"createApp", jsvalue.NewFunction(func(_ ...*jsvalue.JSValue) *jsvalue.JSValue {
			return createApp()
		}),
		"sendJson", jsvalue.NewFunction(sendJSON),
	)
}

func sendJSON(args ...*jsvalue.JSValue) *jsvalue.JSValue {
	if len(args) < 3 {
		return jsvalue.NewUndefined()
	}

	args[0].MethodCall(
		"writeHead",
		args[1],
		jsvalue.ObjectFrom("Content-Type", jsvalue.NewString("application/json")),
	)
	args[0].MethodCall("end", gunjson.Stringify(args[2]))
	return jsvalue.NewUndefined()
}

func createApp() *jsvalue.JSValue {
	routes := make([]route, 0)
	middlewares := make([]*jsvalue.JSValue, 0)
	app := jsvalue.NewObject()

	app.Set("use", jsvalue.NewFunction(func(args ...*jsvalue.JSValue) *jsvalue.JSValue {
		if len(args) < 2 || args[1] == nil || args[1].TypeString() != "function" {
			panic("middleware must be a function")
		}
		middlewares = append(middlewares, args[1])
		return args[0]
	}).MarkAsMethod())

	for _, method := range []string{"get", "post", "put", "delete"} {
		method := method
		app.Set(method, jsvalue.NewFunction(func(args ...*jsvalue.JSValue) *jsvalue.JSValue {
			if len(args) < 3 {
				return jsvalue.NewUndefined()
			}
			routes = append(routes, route{
				method:  strings.ToUpper(method),
				path:    args[1].String(),
				handler: args[2],
			})
			return args[0]
		}).MarkAsMethod())
	}

	app.Set("listen", jsvalue.NewFunction(func(args ...*jsvalue.JSValue) *jsvalue.JSValue {
		if len(args) < 2 {
			return jsvalue.NewUndefined()
		}

		port := args[1]
		callback := jsvalue.NewFunction(func(_ ...*jsvalue.JSValue) *jsvalue.JSValue {
			return jsvalue.NewUndefined()
		})
		if len(args) > 2 && args[2] != nil && args[2].TypeString() == "function" {
			callback = args[2]
		}

		listener := jsvalue.NewFunction(func(listenerArgs ...*jsvalue.JSValue) *jsvalue.JSValue {
			if len(listenerArgs) < 2 {
				return jsvalue.NewUndefined()
			}
			runMiddleware(middlewares, routes, listenerArgs[0], listenerArgs[1], 0)
			return jsvalue.NewUndefined()
		})
		server := nodehttp.CreateServer(false, listener)
		return server.MethodCall("listen", port, callback)
	}).MarkAsMethod())

	return app
}

func runMiddleware(middlewares []*jsvalue.JSValue, routes []route, request, response *jsvalue.JSValue, index int) {
	if index >= len(middlewares) {
		handleRequest(routes, request, response)
		return
	}

	nextCalled := false
	next := jsvalue.NewFunction(func(_ ...*jsvalue.JSValue) *jsvalue.JSValue {
		if nextCalled {
			return jsvalue.NewUndefined()
		}
		nextCalled = true
		runMiddleware(middlewares, routes, request, response, index+1)
		return jsvalue.NewUndefined()
	})
	middlewares[index].Call(request, response, next)
}

func handleRequest(routes []route, request, response *jsvalue.JSValue) {
	input := ""
	request.MethodCall("on", jsvalue.NewString("data"), jsvalue.NewFunction(func(args ...*jsvalue.JSValue) *jsvalue.JSValue {
		if len(args) > 0 && args[0] != nil {
			input += args[0].String()
		}
		return jsvalue.NewUndefined()
	}))
	request.MethodCall("on", jsvalue.NewString("end"), jsvalue.NewFunction(func(_ ...*jsvalue.JSValue) *jsvalue.JSValue {
		if input != "" {
			if !stdjson.Valid([]byte(input)) {
				sendJSON(response, jsvalue.NewNumber(400), jsvalue.ObjectFrom("message", jsvalue.NewString("Invalid JSON body")))
				return jsvalue.NewUndefined()
			}
			body := gunjson.Parse(jsvalue.NewString(input))
			if body == nil || body.TypeString() == "undefined" {
				sendJSON(response, jsvalue.NewNumber(400), jsvalue.ObjectFrom("message", jsvalue.NewString("Invalid JSON body")))
				return jsvalue.NewUndefined()
			}
			request.Set("body", body)
		} else {
			request.Set("body", jsvalue.NewObject())
		}

		dispatchRoute(routes, request, response)
		return jsvalue.NewUndefined()
	}))
}

func dispatchRoute(routes []route, request, response *jsvalue.JSValue) {
	method := request.Get("method").String()
	path := strings.SplitN(request.Get("url").String(), "?", 2)[0]
	for _, candidate := range routes {
		if candidate.method == method && candidate.path == path {
			candidate.handler.Call(request, response)
			return
		}
	}

	sendJSON(response, jsvalue.NewNumber(404), jsvalue.ObjectFrom("message", jsvalue.NewString("Not found")))
}
