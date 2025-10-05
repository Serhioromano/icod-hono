import { drizzle } from 'drizzle-orm/libsql'
import { Hono } from 'hono'

const db = drizzle(process.env.DATABASE_URL)
// const result = await db.run("INSERT INTO users (name, email, token, confirmed, age) values ('Sergey', 'serg@mail.ru', 'sk4hs9dh', 1, 55)");
const result = await db.run('select sqlite_version();')
console.log(result)

const register = { '/api/test/shmest': console.log }

const apis = new Hono().basePath('/api')
apis.post('/:group/:endpoint', async (c) => {
    // const path = routePath(c)

    register[`${c.req.path}`](process.env.DATABASE_URL, result)
    throw new Error(`123 ${c.req.path} and ${c.req.param('endpoint')}`)
})

export default apis
