const { createServer } = require("node:http");

let DEVICES = [
  {
    id: 1,
    device: "Smart Lamp",
    status: "on",
    room: "Kitchen",
    available: true,
  },
//   { 
//     id: 2, 
//     name: "Борщ", 
//     category: "Супи", 
//     price: 120, 
//     available: true 
//   },
//   { 
//     id: 3, 
//     name: "Чизкейк", 
//     category: "Десерти", 
//     price: 150, 
//     available: false 
//   },
];

const PORT = process.env.PORT || 3000;
const HOSTNAME = process.env.HOSTNAME || "localhost";

const server = createServer((req, res) => {
    const method = req.method;
    const parsedUrl = new URL(req.url, `http://${req.headers.host}`);
    const pathname = parsedUrl.pathname;

    res.setHeader("Content-Type", "application/json; charset=utf-8");

// --- GET ---
    if(method === "GET" && pathname === "/devices"){
        const room = parsedUrl.searchParams.get("room");

        let results = [...DEVICES];
        if(room){
            results = results.filter(
                (device) => device.room.toLocaleLowerCase() === room.toLocaleLowerCase()
            );
        }

        res.statusCode = 200;
        return res.end(
            JSON.stringify({
                count: results.length,
                items: results,
            }),
        );
    }

    // --- POST ---
    if(method === "POST" && pathname === "/devices") {
        let body = "";

        req.on("data", chunk => {
            body += chunk.toString();
        });

        req.on("end", () => {
            try {
                const data = JSON.parse(body);
                if(!data.device || !data.status || !data.room){
                    res.statusCode = 400;
                    return res.end(JSON.stringify({error: "device, status, room are required"}));
                }

                const lastId = DEVICES.length > 0 ? DEVICES[DEVICES.length - 1].id : 0;
                const nextId = lastId + 1;

                const newDevice = {
                    id: nextId,
                    device: data.device,
                    status: data.status,
                    room: data.room
                };
                DEVICES.push(newDevice);
                res.statusCode = 201;
                return res.end(JSON.stringify(newDevice));
                } catch(err) {
                    res.statusCode = 401;
                    res.end(JSON.stringify({error: "Invalid JSON"}));
                }
        });
        return;
    }

    // --- PATCH ---
    req.on("end", () => {
    try {
        const updates = JSON.parse(body);

        const index = DEVICES.findIndex((d) => d.id === id);
        if (index === -1) {
            res.statusCode = 404;
            return res.end(JSON.stringify({ error: "Not Found" }));
        }

        if (updates.id) {
            res.statusCode = 400;
            return res.end(JSON.stringify({ error: "Cannot modify id" }));
        }

        DEVICES[index] = { ...DEVICES[index], ...updates };

        res.statusCode = 200;
        return res.end(JSON.stringify({
            message: "Updated",
            device: DEVICES[index]
        }));

    } catch (err) {
        res.statusCode = 400;
        return res.end(JSON.stringify({ error: "Invalid JSON" }));
    }
});
    // --- DELETE ---
    if(method === "DELETE" && pathname.startsWith("/devices/")){
        const id = parseInt(pathname.split("/")[2]);
        const originalLength = DEVICES.length;
        DEVICES = DEVICES.filter((device) => device.id !== id);

        if(DEVICES.length < originalLength){
            res.statusCode = 200;
            res.end(JSON.stringify({message: "Deleted"}));
        } else {
            res.statusCode = 404;
            res.end(JSON.stringify({error: "Not Found"}));
        }
        return;
    }

    res.statusCode = 404;
    res.end(JSON.stringify({error: "Route not found"}));
});

server.listen(PORT, HOSTNAME, () => {
    console.log(`Server running at http://${HOSTNAME}:${PORT}/`);
});


