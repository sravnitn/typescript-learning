//using zod it handles errors

import express from "express";
import { z } from "zod";

const app = express();
app.use(express.json());

// using middleware
app.use((req, res, next) => {
    console.log(req.method, req.url);
    next();
});

// zod schema
const schema = z.object({
    name: z.string().min(3),
    age: z.number().min(18),
    email: z.string().email()

});

// GET
app.get("/", (req, res) => {
    res.status(200).send("Server running");
});

// POST 
app.post("/user", (req, res) => {
   const result = schema.safeParse(req.body);
   if (!result.success) {
        return res.status(400).json(result.error.issues);
    }

    res.status(201).json({
        message: "User created",
        user: result.data
    });
});

// Error middleware
app.use((err, req, res, next) => {
    res.status(500).json({
        message: "Server error"
    });
});

app.listen(6000, () => {
    console.log("Server running on port 6000");
});
