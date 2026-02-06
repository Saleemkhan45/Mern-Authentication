exports.register = async (req, res) => {
    const hashed = await bcrypt.hash(req.body.password, 10);
    await User.create({...req.body, password: hashed});
    res.status(201).json({message: "Registered"})
}

exports.login = async (req, res) => {
    const user = await user.findOne({email: req.body.email})
    if(!user) return res.sendStatus(401)

    const match = await bcrypt.compare(req.body.password, user.password)
    if(!match) return res.sendStatus(401)

    const accessToken = jwt.sign(
        {id: user._id, role: user.role},
        process.env.ACCESS_SECRET,
        {expiresIn: "15m"}
    );

    const refreshToken = jwt.sign(
        {id: user._id},
        process.env.REFRESH_SECRET,
        {expiresIn: "7d"}
    )

    // res.cookie("refreshToken", refreshToken, {
    //     httpOnly: true,
    //     secure: true
    // });
    // res.json({accessToken})

    res.cookie("refreshToken", refreshToken, {
        httpOnly: true,
        secure: true
    })
    res.json({accessToken})
}

