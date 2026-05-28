import express from 'express'
import path from 'path'
import { engine } from 'express-handlebars'
import session from 'express-session'
import affiliateRouter from './routes/affiliate.routes'
import authRouter from './routes/auth.routes'
import { requireAuth } from './middleware/requireAuth'
import * as AffiliateController from "./controllers/affiliate.controller";

const app = express()

const viewsPath = path.join(__dirname, '..', 'views')

const parseDatePartsUTC = (date: Date | string) => {
  const parsedDate = new Date(date)
  if (Number.isNaN(parsedDate.getTime())) return null
  const day = String(parsedDate.getUTCDate()).padStart(2, '0')
  const month = String(parsedDate.getUTCMonth() + 1).padStart(2, '0')
  const year = String(parsedDate.getUTCFullYear())
  return { day, month, year }
}

app.engine('hbs', engine({
  extname: '.hbs',
  defaultLayout: 'main',
  layoutsDir: path.join(viewsPath, 'layouts'),
  helpers: {
    dateFormat: (date: Date | string) => {
      if (!date) return ''
      const parts = parseDatePartsUTC(date)
      if (!parts) return ''
      return `${parts.day}/${parts.month}/${parts.year}`
    },
    dateInput: (date: Date | string) => {
      if (!date) return ''
      const parts = parseDatePartsUTC(date)
      if (!parts) return ''
      return `${parts.year}-${parts.month}-${parts.day}`
    }
  }
}))
app.set('view engine', 'hbs')
app.set('views', viewsPath)

app.use(express.urlencoded({ extended: true }))

app.use(session({
  secret: process.env.SESSION_SECRET ?? 'dev-secret',
  resave: false,
  saveUninitialized: false
}))

app.use((req, _res, next) => {
  _res.locals.session = req.session
  next()
})

app.get('/', requireAuth, (_req, res) => AffiliateController.index(_req, res))
app.use('/login', authRouter)
app.use('/affiliates', requireAuth, affiliateRouter)

export default app
