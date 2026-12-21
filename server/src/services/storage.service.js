import ImageKit from '@imagekit/nodejs'
import config from '../configs/config.js'

const client = new ImageKit({
    privateKey : config.IMAGEKIT_KEY
})

export const uploadFile = async(buffer, fileName, folder="clothing_company") => {

    const result = await client.files.upload({
        file : await ImageKit.toFile(buffer),
        fileName,
        folder
    })

    return result

}