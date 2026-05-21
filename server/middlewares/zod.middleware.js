export default (zodSchema) => (req, res, next) => {
    const result = zodSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({ error: result.error.flatten() });
    }

    req.body = result.data;
    next();
};
