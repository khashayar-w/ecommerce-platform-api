import * as sharp from 'sharp';
import * as mkdirp from 'mkdirp';
import { UploadFileDto } from '../dtos/upload-file.dto';
import { UploadFilesDto } from '../dtos/upload-files.dto';
import * as fs from 'fs';
export const saveImage = async (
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

export const saveImages = async (
  files: Express.Multer.File[],
  body: UploadFilesDto,
) => {
  const destination = 'files/' + (body.folder || '');
  mkdirp.sync(destination + '/main');
  mkdirp.sync(destination + '/resized');
  const fileInfos: Array<{
    fileName: string;
    originalName: string;
    size: string;
  }> = [];

  for (const file of files) {
    if (!file || !file.buffer || !file.originalname) {
      throw new Error('Invalid file input');
    }
    const fileName =
      new Date().toISOString().replaceAll(':', '-').replaceAll('Z', '') +
      '-' +
      file.originalname.split('.')[0] +
      '.webp';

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
    fileInfos.push({
      fileName,
      originalName: file.originalname,
      size: (file.size ?? 0).toString() + ' byte',
    });
  }

  return {
    message: 'Images added successfully',
    folderName: body.folder,
    files: fileInfos,
  };
};

export const deleteImage = async (fileName: string, folder: string = '') => {
  const imagePath = 'files/' + folder;
  try {
    await fs.promises.unlink(`${imagePath}/main/${fileName}`);
    await fs.promises.unlink(`${imagePath}/resized/${fileName}`);
  } catch (error) {
    console.log(error);
  }
};
