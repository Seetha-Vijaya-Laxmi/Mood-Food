package staticExample;

public class Student {
    // these are called instance variable
    String name;
    int rollNo;
    int age;
    public static String institutionName = "sqwe";
    public static final String AFFLIATEDTO = "JNTUH";


     static void greet(){
         System.out.println("Hello World");
         //rollno = 12; // can't access the instance variable
         Student student = new Student();
         student.rollNo = 32; // can create like this
     }
     static String greet(String institutionName){
         System.out.println("in greet method");
         return "Hello "+institutionName+"ians!";
     }

     static {
         System.out.println("in static block");
     }
}

