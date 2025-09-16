import { useState } from 'react'

function Form() {
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    github: '',
  })

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    })
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    console.log('formData', formData)
  }

  return (
    <form className="flex flex-col gap-6 mt-10" onSubmit={handleSubmit}>
      <div className="flex flex-col text-left gap-4">
        <label htmlFor="fullname" className="text-[20px]">
          Full Name
        </label>
        <input
          type="text"
          id="fullname"
          name="fullname"
          placeholder="Jorge Ruiz"
          onChange={handleChange}
          className="rounded-xl border border-neutral-700 bg-neutral-900 w-full p-4 text-neutral-300"
        />
      </div>
      <div className="flex flex-col text-left gap-4">
        <label htmlFor="email" className="text-[20px]">
          Email Address
        </label>
        <input
          type="text"
          id="email"
          name="email"
          placeholder="example@email.com"
          onChange={handleChange}
          className="rounded-xl border border-neutral-700 bg-neutral-900 w-full p-4 text-neutral-300"
        />
      </div>
      <div className="flex flex-col text-left gap-4">
        <label htmlFor="github" className="text-[20px]">
          GitHub Username
        </label>
        <input
          type="text"
          id="github"
          name="github"
          placeholder="@yourusername"
          onChange={handleChange}
          className="rounded-xl border border-neutral-700 bg-neutral-900 w-full p-4 text-neutral-300"
        />
      </div>

      <button
        type="submit"
        className="w-full bg-orange-500 p-4 rounded-xl text-neutral-900 font-bold text-[20px] cursor-pointer"
      >
        Generate My Ticket
      </button>
    </form>
  )
}

export default Form
