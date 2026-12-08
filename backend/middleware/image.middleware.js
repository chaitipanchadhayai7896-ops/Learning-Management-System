import "dotenv/config";
import multer from "multer";
import ImageKit, { toFile } from "@imagekit/nodejs";

const storage = multer.memoryStorage();

const upload = multer({
    storage,
    limits: {
        fileSize: 3 * 1024 * 1024
    },
    fileFilter: (req, file, cb) => {

        const filetype = [
            "image/jpeg",
            "image/jpg",
            "image/png",
            "image/gif",
            "image/webp"
        ];

        if (filetype.includes(file.mimetype)) {
            cb(null, true);
        }
        else {
            cb(new Error("invalid file type"), false);
        }
    }
});

// ImageKit Configuration
const imagekit = new ImageKit({
    privateKey: process.env.PRIVATE_KEY
});

// Image Upload Function
export async function images(buffer, filename) {

    const response = await imagekit.files.upload({
        file: await toFile(buffer, filename),
        fileName: filename,
        folder: "store-img"
    });

    return {
        url: response.url,
        fileId: response.fileId
    };
}

export default upload;
