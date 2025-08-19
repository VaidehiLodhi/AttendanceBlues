const {DaysOfWeek, PrismaClient} = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    const bigData = await prisma.subject.create({
        data: {
            name: "Big Data",
            teacher: "Sanjay Sir"
        }
    });

    const toc = await prisma.subject.create({
        data: {
           name: "TOC",
           teacher: "Anshul ma'am" 
        }
    })

    const iot = await prisma.subject.create({
        data: {
           name: "IOT",
           teacher: "Khyati ma'am" 
        }
    })

    const dataViz = await prisma.subject.create({
        data: {
           name: "Data Visualization",
           teacher: "Ashish sir" 
        }
    })

    const blockchain = await prisma.subject.create({
        data: {
           name: "Blockchain",
           teacher: "Rahul johari sir" 
        }
    })

    const bigDataLab = await prisma.subject.create({
        data: {
           name: "Big Data Lab",
           teacher: "Sanjay Sir" 
        }
    })

    const technicalWriting = await prisma.subject.create({
        data: {
           name: "Technical Writing",
           teacher: "Chetna ma'am" 
        }
    })

    const dataVizLab = await prisma.subject.create({
        data: {
           name: "Data Visuallization Lab",
           teacher: "Ashish sir" 
        }
    })

    await prisma.timetable.createMany({
        data : [
            {
                dayofweek: DaysOfWeek.TUEDAY,
                startTime: new Date("2025-08-18T11:00:00"),
                endTime: new Date("2025-08-18T12:00:00"),
                subjectId: blockchain.id
            },
            {
                dayofweek: DaysOfWeek.TUEDAY,
                startTime: new Date("2025-08-18T12:00:00"),
                endTime: new Date("2025-08-18T13:00:00"),
                subjectId: toc.id
            },
            {
                dayofweek: DaysOfWeek.TUEDAY,
                startTime: new Date("2025-08-18T14:00:00"),
                endTime: new Date("2025-08-18T15:00:00"),
                subjectId: iot.id
            },
            {
                dayofweek: DaysOfWeek.TUEDAY,
                startTime: new Date("2025-08-18T15:00:00"),
                endTime: new Date("2025-08-18T16:00:00"),
                subjectId: dataViz.id
            }
        ]
    })
}

main().catch(err => {
    console.log(err)
}).finally(() => prisma.$disconnect());