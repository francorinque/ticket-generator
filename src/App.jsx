import FormSection from './components/FormSection'
import Logo from './components/ui/Logo'

import squigglyRight from '/images/pattern-squiggly-line-top.svg'
import squigglyLineBottomMobile from '/images/pattern-squiggly-line-bottom-mobile-tablet.svg'

function App() {
  return (
    <section className="bg-home bg-cover bg-center bg-no-repeat min-h-screen relative">
      <img
        src={squigglyRight}
        alt="svg line"
        className="absolute top-[2vh] right-0 w-30"
      />
      <img
        src={squigglyLineBottomMobile}
        alt="svg line"
        className="absolute bottom-0 left-0 w-90 z-1"
      />
      <main
        className="w-full max-w-7xl mx-auto  px-4 text-center flex flex-col justify-center items-center gap-4 
        bg-lines py-10 relative z-2"
      >
        <Logo />
        <FormSection />
      </main>
    </section>
  )
}

export default App
