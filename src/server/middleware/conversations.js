const fs = require('fs')
const path = require('path')

// Need this middleware to catch some requests
// and return both conversations where userId is sender or recipient
module.exports = (req, res, next) => {
  if (/conversations/.test(req.url) && req.method === 'GET') {
    // read the file each time to get the new conversations
    const db = JSON.parse(fs.readFileSync(path.join(__dirname, '../db.json'), 'utf8'))
    
    const userId = req.query?.senderId
    const result = db?.conversations?.filter(
      conv => conv.senderId == userId || conv.recipientId == userId
    )

    res.status(200).json(result)
    return
  }

  next()
}