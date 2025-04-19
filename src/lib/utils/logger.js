export const getLogger = (url, p) => {
	if (!p.is_logging_enabled) return {}
	
	return new Proxy(
		{

		},
		{
			get(target, prop, receiver) {
				const value = Reflect.get(target, prop, receiver)
				
				if (typeof value === 'function') {
					return (...args) => {
						if (p.should_print_logs) {
							console.log(({
								path: url.pathname,
								timestamp: {
									relative: +performance.now().toFixed(0),
									absolute: Date.now(),
								},
								call: {
									fn: String(prop),
									args
								}
							}))
						}
						
						return value.apply(target, args)
					}
				}

				return value
			}
		}
	)
}
