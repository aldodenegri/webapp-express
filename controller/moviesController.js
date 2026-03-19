const dbConfiguration = require('../data/db.js');

function index(req, res) {
    const sqlQuery = "SELECT title,director,genre,release_year,abstract FROM movies";
    dbConfiguration.query(sqlQuery, (err, rows) => {
        if (err) {
            return res.status(500).json({ error: "DB error", message: "Errore nel caricare la query" });
        }
        res.status(200).json({
            rows
        })
    });
}
function show(req, res) {
    const id = Number(req.params.id);
    if (isNaN(id)) {
        return res.status(400).json({
            error: "Params error",
            message: "Valore id non numerico ed errato"
        });
    }
    const query1 = "SELECT title,director,genre,release_year,abstract FROM movies where id = ?";
    const query2 = "SELECT r.name,r.vote,r.text FROM reviews r WHERE movie_id = ? ";
    const prepStatement = [id];
    dbConfiguration.query(query1, prepStatement, (err, rows) => {
        if (err) {
            return res.status(500).json({
                error: "DB error",
                message: "Errore nel caricare la show"
            });
        }
        if (rows.length === 0) {
            return res.status(404).json({ error: "Movie not found" });
        }

        dbConfiguration.query(query2, prepStatement, (err, rows2) => {
            if (err) {
                console.error(err.message);
                return res.status(500).json({
                    error: "Query error",
                    message: err.message
                });
            }
            res.status(200).json({
                rows,
                Reviews: rows2
            });
        });

    });
}
const opCrud = {
    index,
    show
}

module.exports = opCrud;