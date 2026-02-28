const {body}=require("express-validator")
exports.registerValidation=[
      body("name").notEmpty().withMessage("name required"),

      body("email").isEmail().withMessage("invalid email"),

      body("password").isLength({min:6}).withMessage("miminum 6 charactters")

]

exports.loginValidation=[
      body("email").isEmail().withMessage("invalid email"),

      body("password").isLength({min:6}).withMessage("miminum 6 charactters")
]