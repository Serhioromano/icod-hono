import { Hono } from 'hono'
import { serveStatic } from 'hono/bun'
import { logger } from 'hono/logger'
import { routePath } from 'hono/route'
import apis from './apis'
import tools from './tools'

const app = new Hono()

app.route('/', apis)
app.route('/', tools)

app.use(logger())
app.use('*', serveStatic({ root: './ui' }))
app.use('*', serveStatic({ path: './ui/index.html' }))

app.notFound((_c) => {
    throw new Error('Page not found')
})

app.onError((err, c) => {
    console.error(`${err}`)
    return c.json(
        {
            success: false,
            error: {
                msg: `${err}`,
                code: 200,
            },
        },
        200,
    )
})

export default app
