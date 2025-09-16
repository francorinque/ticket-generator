import Form from './Form'
import Upload from './ui/Upload'

function FormSection() {
  return (
    <section>
      <div className="space-y-4 mt-3">
        <h1 className="text-3xl font-bold">
          Your Journey to Coding Conf 2025 Starts Here!
        </h1>
        <p className="text-neutral-300">
          Secure your spot at next year's biggest coding conference
        </p>
      </div>
      <Upload />
      <Form />
    </section>
  )
}

export default FormSection
