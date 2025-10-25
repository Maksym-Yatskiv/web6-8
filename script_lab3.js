class Student {
    constructor (name, avgMark) {
        this.name = name;

        if (avgMark > 0 && avgMark <= 5)
            this.s = avgMark;
        else
            this.s = 2;
    }

    getScholarship() {
        return Math.round(3000 + 1000 * (this.s - 5));
    }

}

class Master extends Student {
    constructor (name, avgMark, spec) {
        super(name, avgMark);
        this.spec = spec;
    }

    getScholarship(m) {
        if (isNaN(m))
            m = 0;
        return Math.round(super.getScholarship() + Number(m));
    }
}


function res() {
    const studentName = document.getElementById("studentName").value;
    const studentAvgMark = parseFloat(document.getElementById("studentAvgMark").value);

    const masterName = document.getElementById("masterName").value;
    const masterAvgMark = parseFloat(document.getElementById("masterAvgMark").value);
    const masterSpecialty = document.getElementById("specialty").value;
    const incrScholarship = parseFloat(document.getElementById("incrScholarship").value);
    console.log(incrScholarship);

    const student = new Student(studentName, studentAvgMark);
    const master = new Master(masterName, masterAvgMark, masterSpecialty);


    document.getElementById("resStudent").innerHTML = `Стипендія студента = ${student.getScholarship()}`;
    document.getElementById("resMaster").innerHTML = `Стипендія магістра = ${master.getScholarship(incrScholarship)}`;
}
