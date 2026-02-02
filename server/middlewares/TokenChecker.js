const jwt = require('jsonwebtoken')

const tokenchecker = (req, res, next) => {
    const auth = req.headers["authorization"]
    if (!auth) {
        return res.status(403).json({
            message: "Unauthorization-JsonToken "
        });
    }

    try {
        const decode_jwt = jwt.verify(auth, process.env.JWT_TOKEN_KEY);
        req.user = decode_jwt
        console.log("verified")
        next();
    }
    catch (err) {
        return res.status(403).json({
            message: "Not verified Unauthorization occured"
        }, err)
    }
}

module.exports = tokenchecker;