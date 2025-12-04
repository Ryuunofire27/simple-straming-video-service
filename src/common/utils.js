const fs = require('fs')
const path = require('path')

const getFilesOnDirectory = (path) => {
  const files = fs.readdirSync(path,{
    recursive: true,
  })
  return files;
}

const loadControllers = (app, absolutePath, routesPrefix) => {
  const router = require('express').Router()
  const files = getFilesOnDirectory(absolutePath)
  const routes = []
  for (const file of files) {
    const filePath = path.join(absolutePath, file);
    const stat = fs.statSync(filePath)
    if(stat.isDirectory()) continue;
    const directoriesNested = file.split('/');
    let prefix = '';
    if(directoriesNested.length > 1){
      directoriesNested.pop()
      prefix = '/' + directoriesNested.join('/')
    }
    const { prefix: _prefix, router: _router } = require(filePath)
    prefix = prefix + _prefix;
    console.log(prefix)
    routes.push(router.use(prefix, _router))
  }
  app.use(routesPrefix, routes);
}

module.exports = {
  getFilesOnDirectory,
  loadControllers
}