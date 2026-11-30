const signup = (req, res) => {
    try {
        res.status(200).json({
            statu : "true",
            message : "user signup sucessfully"
        })
    } catch (error) {
         res.status(400).json({
            statu : "false",
            message : error.message
         })
    }
};

const login = (req, res) => {};

export {signup , login}
