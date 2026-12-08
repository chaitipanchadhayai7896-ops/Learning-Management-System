import Image from "../Model/image.model.js";
import { images } from "../services/image.services.js";

export async function imagecontroller(req, res) {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "Please upload file"
            });
        }

        const response = await images(
            req.file.buffer,
            req.file.originalname
        );

        const senddata = await Image.create({
            image: response.url,
            fileId: response.fileid
        });

        return res.status(201).json({
            message: "File uploaded successfully",
            data: senddata
        });

    } catch (error) {
        console.log("Upload Error:", error);

        return res.status(500).json({
            message: error.message
        });
    }
}
