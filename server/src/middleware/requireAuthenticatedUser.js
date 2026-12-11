
export function requireAuthenticatedUser(req, res, next) {
  if (!req.user?.uid) {
    return res.status(401).json({
      success: false,
      message: 'Authentication required',
    })
  }

  next()
}
