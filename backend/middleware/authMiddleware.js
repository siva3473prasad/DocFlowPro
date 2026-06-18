const jwt = require('jsonwebtoken');

/* =====================================
VERIFY TOKEN
===================================== */

const verifyToken = (req, res, next) => {

    try {

        let token = null;

        /* Authorization Header */
        const authHeader =
            req.headers.authorization;

        if (
            authHeader &&
            authHeader.startsWith('Bearer ')
        ) {

            token =
                authHeader.split(' ')[1];

        }

        /* Query String Token
           For file downloads */
        if (
            !token &&
            req.query.token
        ) {

            token =
                req.query.token;

        }

        if (!token) {

            return res.status(401).json({
                success: false,
                message:
                    'Authentication token required'
            });

        }

        const decoded =
            jwt.verify(
                token,
                process.env.JWT_SECRET
            );

        req.user = decoded;

        next();

    } catch (error) {

        console.error(
            'JWT Error:',
            error.message
        );

        return res.status(401).json({
            success: false,
            message:
                'Session expired. Please login again.'
        });

    }

};

/* =====================================
AUTHORIZE ROLES
===================================== */

const authorize = (...roles) => {

    return (
        req,
        res,
        next
    ) => {

        if (!req.user) {

            return res.status(401).json({
                success: false,
                message: 'Unauthorized'
            });

        }

        if (
            roles.length > 0 &&
            !roles.includes(
                req.user.role
            )
        ) {

            return res.status(403).json({
                success: false,
                message: 'Access denied'
            });

        }

        next();

    };

};

module.exports = {
    verifyToken,
    authorize
};