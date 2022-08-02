const isCreator = (req, res, next) => {
  try {
    if (req.user.role == 'creator') {
      next();
    } else {
      res.status(400).json({ success: false, msg: 'Access Denied' });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};


const isAdminOrUser = (req, res, next) => {
  try {
    if (req.user.role == 'admin' || req.user.role == 'user') {
      next();
    } else {
      res.status(400).json({ success: false, msg: 'Access Denied' });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};







const isAdmin = (req, res, next) => {
  try {
    if (req.user.role == 'admin') {
      next();
    } else {
      res.status(400).json({ success: false, msg: 'Access Denied' });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
};



module.exports = {isCreator,isAdminOrUser,isAdmin}
