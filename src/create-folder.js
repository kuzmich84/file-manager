import { existsSync, mkdir } from 'fs'

export const createFolder = (folderPath) => {
    console.log(folderPath)
  if (existsSync(folderPath)) {
    console.log('Folder didn`t create. Folder has exists yet.')
  }
 mkdir(folderPath, { recursive: true }, (err) => {
  if (err) {
    console.error(err);
  }
});
}
