// import ImageKit, { toFile } from '@imagekit/nodejs';
// const privatekey=process.env.PRIVATE_KEY;

// if(!privatekey){
//     throw new Error("private kry is missing");
// }
// const imagekit=new ImageKit({privatekey});
// export async function images(buffer,filename) {
//     const response=await imagekit.files.upload({
//         file: await toFile(buffer,filename),
//         fileName: filename,
//         folder:"store-img"
//     })
//     return{
//         url:response.url,
//         fileid:response.fileId
//     }
    
// }





import ImageKit, { toFile } from "@imagekit/nodejs";

const privatekey = process.env.PRIVATE_KEY;

if (!privatekey) {
    throw new Error("Private key is missing");
}

const imagekit = new ImageKit({
    privateKey: privatekey
});

export async function images(buffer, filename) {
    const response = await imagekit.files.upload({
        file: await toFile(buffer, filename),
        fileName: filename,
        folder: "store-img"
    });

    return {
        url: response.url,
        fileid: response.fileId
    };
}
