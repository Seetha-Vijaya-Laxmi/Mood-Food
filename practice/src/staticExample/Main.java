package staticExample;

public class Main {
    public static void main(String[] args) {
        System.out.println(Student.AFFLIATEDTO);
        Student.institutionName = "SWEC";
        //System.out.println(Student.institutionName);
        //Student student = new Student();
        //  even though we created a new object the value will be changed as it i static
        //System.out.println(student.institutionName);
        Student.greet();
        CollegeStudent.greet();
        // will print the parent method bcz will check the reffernce type
        //Student stu = new CollegeStudent();
        //stu.greet();
        Student.greet("swec");

    }
}
