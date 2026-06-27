package staticExample;

public class CollegeStudent extends Student {
    String name;
    int age;
    //@Override //Static methods cannot be annotated with @Override
    static void greet(){
        System.out.println("Hello College Student");
    }
}
