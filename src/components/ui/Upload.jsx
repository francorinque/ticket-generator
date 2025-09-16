import { useCallback, useState } from 'react'
import { useDropzone } from 'react-dropzone'
import { IoMdCloudUpload, IoMdInformationCircleOutline } from 'react-icons/io'

function Upload() {
  const [image, setImage] = useState(null)

  const onDrop = useCallback((acceptedFiles) => {
    console.log(acceptedFiles)
    const file = acceptedFiles[0]
    const reader = new FileReader()
    reader.onabort = () => console.log('file reading was aborted')
    reader.onerror = () => console.log('file reading has failed')
    reader.onload = () => {
      setImage(reader.result)
    }
    reader.readAsDataURL(file)
  }, [])
  const { getRootProps, getInputProps, open } = useDropzone({ onDrop })

  const handleRemoveImage = () => {
    setImage(null)
  }

  const handleChangeImage = () => {
    open()
  }

  return (
    <div>
      <div className="mt-20 text-left">
        <label htmlFor="avatar" className="text-[20px]">
          Upload Avatar
        </label>
        <div
          className="flex flex-col items-center justify-center gap-4  mt-4 p-6 text-center 
          bg-neutral-900 border-dashed border-spacing-[10px] border-2 border-neutral-700 rounded-xl text-neutral-300"
        >
          <div className="border bg-neutral-900 overflow-hidden border-neutral-700 rounded-xl w-15 h-15 flex items-center justify-center ">
            {image ? (
              <img
                src={image}
                alt="avatar"
                className="w-15 h-15 object-cover"
              />
            ) : (
              <div {...getRootProps()} className="cursor-pointer">
                <IoMdCloudUpload size={30} className="text-orange-500" />
              </div>
            )}
          </div>
          <input {...getInputProps()} />

          {image ? (
            <div className="flex items-center gap-4">
              <button
                className="underline drag-labels"
                onClick={handleRemoveImage}
              >
                Remove image
              </button>
              <button className="drag-labels" onClick={handleChangeImage}>
                Change image
              </button>
            </div>
          ) : (
            <>
              <p className="text-neutral-300 text-[20px]">
                Drag and drop or click to upload
              </p>
              <div className="text-sm mt-4 text-neutral-300 flex items-center justify-start gap-2">
                <span>
                  <IoMdInformationCircleOutline />
                </span>{' '}
                Upload your photo (JPG or PNG, max size: 500KB).
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Upload
