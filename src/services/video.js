const prisma = require("../db/lib/prisma")

const createVideo = async ({
  name,
  description,
  url,
  created_by
}) => {
  return await prisma.video.create({
    data: {
      title: name,
      description,
      url,
      created_by,
      published: true,
      updated_by: created_by
    }
  })
}

module.exports = {
  createVideo
}