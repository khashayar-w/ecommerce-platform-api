import * as sharp from 'sharp';
import * as mkdirp from 'mkdirp';
import { UploadFileDto } from '../dtos/upload-file.dto';

export const saveFiles = async (
  file: Express.Multer.File,
  body: UploadFileDto,
) => {
  const destination = 'files/' + body.folder;
  mkdirp.sync(destination + '/main');
  mkdirp.sync(destination + '/resized');

  const fileName =
    new Date().toISOString().replaceAll(':', '-').replaceAll('Z', '') +
    '-' +
    file.originalname.split('.')[0] +
    '.webp';

  if (!file || !file.buffer || !file.originalname) {
    throw new Error('Invalid file input');
  }
  await sharp
    .default(file.buffer)
    .webp()
    .toFile(destination + '/main/' + fileName);
  await sharp
    .default(file.buffer)
    .resize({
      height: body.height || 200,
      width: body.width || 200,
    })
    .webp()
    .toFile(destination + '/resized/' + fileName);

  return {
    message: 'Image added successfully',
    folderName: body.folder,
    fileName: fileName,
    originalName: file.originalname,
    size: file.size.toString() + ' ' + 'byte',
  };
};
