"use client"

const UploadedFiles = ({files}:{files:File[]}) => {

  return (
    <div className="p-8">
        <h1 className="text-2xl">Uploaded Files</h1>
        <div className="grid grid-cols-4 gap-4">
            {files?.map((name) => (
        <img height="full" width="full" key={name} src={`http://localhost:5000/uploads/${encodeURIComponent(name)}`} alt={name} />
      ))}
        </div>
    </div>
  )
}

export default UploadedFiles