const testingController = (req, res) => {
    res.status(200).send("<h1>welcome to node server</h1>");
};

module.exports = { testingController };