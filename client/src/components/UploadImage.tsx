import  { useState } from 'react'
import axios from 'axios';

export default function UploadImage() {
    const [image,setImage] = useState<string>("");
    const [url,setUrl] = useState<string>("")
    const handleChange = (e:any) => {
        console.log(11111,e.target.files[0]);
        setImage(e.target.files[0])
    }
    const saveImage = async () => {
        console.log(22222,image);
        const formData = new FormData();
        formData.append("file",image);
        formData.append("upload_preset",import.meta.env.VITE_UPLOAD_PRESET);
        formData.append('cloud_name', import.meta.env.VITE_CLOUD_NAME);
        try {
            const res = await axios.post(`https://api.cloudinary.com/v1_1/${import.meta.env.VITE_CLOUD_NAME}/image/upload`,formData);
            console.log("kết quả trả về",res.data);
            setUrl(res.data.url)
        } catch (error) {
            console.log("lỗi",error);
            
        }
        /*
        const formData = new FormData();
        formData.append('file', file);  
        formData.append('upload_preset', 'my_unsigned_preset')
        formData.append('cloud_name', 'your_cloud_name');
        https://api.cloudinary.com/v1_1/your_cloud_name/image/upload'
        */ 
    }
        
  return (
    <div>
      <h1>tải ảnh lên cloud</h1>
      <input type="file" onChange={handleChange}/>
      <button onClick={saveImage}>lưu</button>
      <p>sau khi đc upload</p>
      <img src={url} alt="" />
    </div>
  )
}
