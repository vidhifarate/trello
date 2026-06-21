import multer from "multer";

const imageFilter= ['image/jpeg', 'image/png', 'image/jpg'];
 export const imageUpload = multer({

  storage:multer.memoryStorage(),

  fileFilter:(req, file, cb)=>{
    if(imageFilter.includes(file.mimetype)){
      cb(null,true);
    }else{
      cb(new Error("Only image files are allowed!"));
    }
  }


});


const pdfFilter = ['application/pdf'];
export const pdfUpload = multer({
  storage:multer.memoryStorage(),
  fileFilter:(req, file, cb)=>{
    if(pdfFilter.includes(file.mimetype)){
      cb(null,true);
    }else{
      cb(new Error("Only PDF files are allowed!"));
    }
  }
});

export default { imageUpload, pdfUpload };
