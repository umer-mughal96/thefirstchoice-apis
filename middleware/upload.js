const multer = require('multer');
const path = require('path')

const storage = multer.diskStorage({
	destination: './images',
	filename: (req, file, cb) => {
	  cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname))
	}
  })
  
  
  const uploadImage = multer({
	storage: storage
  })
  

module.exports = {uploadImage};

