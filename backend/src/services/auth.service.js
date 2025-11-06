class AuthService {
    constructor(UserModel, bcrypt, jwt) {
        this.UserModel = UserModel;
        this.bcrypt = bcrypt;
        this.jwt = jwt;
    }

    async registerUser(username, email, password) {
        const hashedPassword = await this.bcrypt.hash(password, 10);
        const newUser = new this.UserModel({
            username,
            email,
            password: hashedPassword,
        });
        return await newUser.save();
    }

    async loginUser(email, password) {
        const user = await this.UserModel.findOne({ email });
        if (!user) {
            throw new Error('User not found');
        }
        const isMatch = await this.bcrypt.compare(password, user.password);
        if (!isMatch) {
            throw new Error('Invalid credentials');
        }
        const token = this.generateToken(user._id);
        return { user, token };
    }

    generateToken(userId) {
        return this.jwt.sign({ id: userId }, process.env.JWT_SECRET, { expiresIn: '1h' });
    }
}

export default AuthService;