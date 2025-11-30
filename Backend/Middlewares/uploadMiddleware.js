import multer from "multer";
import path from "path";
import fs from "fs";

// Ensure directory exists
const uploadPath = "uploads/csv";
fs.mkdirSync(uploadPath, { recursive: true });

// Define storage strategy
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    console.log("Multer: Destination function called");
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    console.log("Multer: Filename function called");
    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const allowedMimeTypes = new Set([
  "text/csv",
  "application/vnd.ms-excel",
  "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
]);

const allowedExtensions = [".csv", ".xls", ".xlsx"];

// Allow only CSV or Excel files
const fileFilter = (req, file, cb) => {
  console.log("Multer: FileFilter function called, file mimetype:", file.mimetype);
  const normalizedName = file.originalname.toLowerCase();
  if (allowedMimeTypes.has(file.mimetype) || allowedExtensions.some((ext) => normalizedName.endsWith(ext))) {
    cb(null, true);
  } else {
    cb(new Error("Only CSV or Excel files are allowed!"), false);
  }
};

const upload = multer({ storage, fileFilter });

export default upload;
