const express = require('express');
const app = express();
const fs = require('fs');
const path = require('path');

app.use(express.static("public"))

const port = 3002;

const person = {
    location_info:{planet:'Earth', continent:'North America', country:'United States of America', state:'Ohio', county:'Delaware', city:'Lewis Center', address:'4029 Edgewater Ct, Lewis Center, Ohio, 43035'},
    
    family_info:{mom:'Manali', dad:'Ameya', brother:'Nihaan', cousins:'', family_last_name:'Vaidya', mom_side_info:{grandmother_mom_side:'Shilpa', grandfather_mom_side:'', uncle_mom_side:'Siddhesh', mom_previous_last_name:'Shirke', mom_last_name:'Vaidya'}, dad_side_info:{grandmother_dad_side:'Shubhada', grandfather_dad_side:'Mohan', uncle_dad_side:'Nikhil', dad_last_name:'Vaidya'} },

    my_info:{first_name:'Vivaan', middle_name:'Ameya', last_name:'Vaidya', age_when_made:'9', birthday_info:{birthday_year:'2015', birthday_month:'Feburary', birthday_date:'16', birthday:'February, 16, 2015', birthday_num:'02/16/2015'}, school_info:{school_at_time_of_making:'Freedom Trail Elementry', school_mascot:'Falcon', award_status:'Blue Ribbon in 2019', school_district:'Olentangy'}}
}

app.get('/', (req, res) => {
    const filepath = path.join(__dirname, "landing_page.html")
    fs.readFile(filepath, "utf-8", (err, data) => {
        if (err) {
            res.status(500).send('Error sending page')
            return
        }
        res.send(data)
    })
})

app.get('/api', (req, res) => {
    res.json(person)
})

app.get('/google_news', (req, res) => {
    const filepath = path.join(__dirname, "google_news_page.html")
    fs.readFile(filepath, "utf-8", (err, data) => {
        if (err) {
            res.status(500).send('Error sending page')
            return
        }
        res.send(data)
    })
})

app.get('/microsoft_news', (req, res) => {
    const filepath = path.join(__dirname, "microsoft_news_page.html")
    fs.readFile(filepath, "utf-8", (err, data) => {
        if (err) {
            res.status(500).send('Error sending page')
            return
        }
        res.send(data)
    })
})

app.get('/home', (req, res) => {
    const filepath = path.join(__dirname, "home_page.html")
    fs.readFile(filepath, "utf-8", (err, data) => {
        if (err) {
            res.status(500).send('Error sending page')
            return
        }
        res.send(data)
    })
})

app.get('/contact', (req, res) => {
    const filepath = path.join(__dirname, "contact_page.html")
    fs.readFile(filepath, "utf-8", (err, data) => {
        if (err) {
            res.status(500).send('Error sending page')
            return
        }
        res.send(data)
    })
})

app.get('/help', (req, res) => {
    const filepath = path.join(__dirname, "help_page.html")
    fs.readFile(filepath, "utf-8", (err, data) => {
        if (err) {
            res.status(500).send('Error sending page')
            return
        }
        res.send(data)
    })
})

app.listen(port, () => console.log(`my server is running at http://localhost:${port}`));