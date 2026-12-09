import java.lang.reflect.*;
import java.nio.file.*;
import java.util.*;
import java.io.*;
// Usage : ShGet <index> ; lit sur stdin des lignes « count <livre> », « dump <livre> » ou « get <livre>-<id page> »
public class ShGet {
  static Object inv(Object o, String m, Object... args) throws Exception {
    Class<?> c = (o instanceof Class) ? (Class<?>) o : o.getClass();
    for (Method x : c.getMethods()) if (x.getName().equals(m) && x.getParameterCount() == args.length) {
      try { return x.invoke(o instanceof Class ? null : o, args); } catch (IllegalArgumentException e) { }
    }
    throw new NoSuchMethodException(c.getName() + "." + m + "/" + args.length);
  }
  static Class<?> C(String n) throws Exception { return Class.forName("org.apache.lucene." + n); }
  public static void main(String[] a) throws Exception {
    Object dir = C("store.FSDirectory").getMethod("open", Path.class).invoke(null, Paths.get(a[0]));
    Object r = C("index.DirectoryReader").getMethod("open", C("store.Directory")).invoke(null, dir);
    Object searcher = C("search.IndexSearcher").getConstructor(C("index.IndexReader")).newInstance(r);
    Object sf = inv(r, "storedFields");
    Constructor<?> term = C("index.Term").getConstructor(String.class, String.class);
    Constructor<?> tq = C("search.TermQuery").getConstructor(C("index.Term"));
    BufferedReader in = new BufferedReader(new InputStreamReader(System.in, "UTF-8"));
    PrintStream out = new PrintStream(new FileOutputStream(FileDescriptor.out), true, "UTF-8");
    String line;
    while ((line = in.readLine()) != null) {
      String[] p = line.trim().split("\\s+"); if (p.length < 2) continue;
      if (p[0].equals("count")) {
        Object q = tq.newInstance(term.newInstance("book_key", p[1]));
        out.println("COUNT\t" + p[1] + "\t" + inv(searcher, "count", q));
      } else if (p[0].equals("dump")) {
        Object q = tq.newInstance(term.newInstance("book_key", p[1]));
        int total = (Integer) inv(searcher, "count", q);
        if (total == 0) { out.println("DUMP\t" + p[1] + "\t0"); continue; }
        Object td = inv(searcher, "search", q, total);
        Object[] sd = (Object[]) td.getClass().getField("scoreDocs").get(td);
        int[] docs = new int[sd.length];
        for (int k = 0; k < sd.length; k++) docs[k] = (Integer) sd[k].getClass().getField("doc").get(sd[k]);
        java.util.Arrays.sort(docs);
        for (int doc : docs) {
          Object d = inv(sf, "document", doc);
          Object id = inv(d, "get", "id"), body = inv(d, "get", "body"), foot = inv(d, "get", "foot");
          out.println("PAGE\t" + id + "\t" + String.valueOf(body).replace('\n', ' ').replace('\r', ' ').replace('\t', ' ')
            + "\tFOOT\t" + String.valueOf(foot).replace('\n', ' ').replace('\r', ' ').replace('\t', ' '));
        }
        out.println("DUMP\t" + p[1] + "\t" + docs.length);
      } else if (p[0].equals("get")) {
        Object q = tq.newInstance(term.newInstance("id", p[1]));
        Object td = inv(searcher, "search", q, 50);
        Object[] sd = (Object[]) td.getClass().getField("scoreDocs").get(td);
        if (sd.length == 0) { out.println("PAGE\t" + p[1] + "\tABSENT"); continue; }
        int[] docs = new int[sd.length];
        for (int k = 0; k < sd.length; k++) docs[k] = (Integer) sd[k].getClass().getField("doc").get(sd[k]);
        java.util.Arrays.sort(docs);
        StringBuilder b = new StringBuilder(), f = new StringBuilder();
        for (int doc : docs) {
          Object d = inv(sf, "document", doc);
          Object body = inv(d, "get", "body"), foot = inv(d, "get", "foot");
          if (body != null) b.append(body).append(' ');
          if (foot != null) f.append(foot).append(' ');
        }
        out.println("PAGE\t" + p[1] + "\t" + b.toString().replace('\n', ' ').replace('\t', ' ') + "\tFOOT\t" + f.toString().replace('\n', ' ').replace('\t', ' ') + "\tN\t" + docs.length);
      }
    }
  }
}
