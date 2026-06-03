import java.io.FileWriter;

public class FileWriting {
    public static void main(String[] args) {
        try {
            FileWriter fw = new FileWriter("output.txt");
            fw.write("Hello File Handling");
            fw.close();

            System.out.println("Data written successfully");
        } catch(Exception e) {
            System.out.println(e);
        }
    }
}