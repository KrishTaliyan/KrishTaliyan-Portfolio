import Page from '../components/Page'
import { homePath } from '../routes'

export default function NotFound() {
  return (
    <Page>
      <div className="container-x flex min-h-[80vh] flex-col items-start justify-center">
        <h1 className="heading">This page doesn&apos;t exist</h1>
        <p className="lede mt-4">The link may be old or mistyped.</p>
        <a href={homePath} className="btn mt-8 bg-white text-ink-950 hover:bg-slate-200">
          Go to the home page
        </a>
      </div>
    </Page>
  )
}
