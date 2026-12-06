package com.saqr.maydan;

import android.content.ContentProvider;
import android.content.ContentValues;
import android.database.Cursor;
import android.database.MatrixCursor;
import android.net.Uri;
import android.os.ParcelFileDescriptor;
import android.provider.OpenableColumns;
import java.io.File;
import java.io.FileNotFoundException;

// بيطلّع ملف الـAPK نفسه كـcontent:// عشان زر "شارك اللعبة" يبعته لأي تطبيق
// من غير FileProvider (مفيش androidx في البناء ده).
public class ApkProvider extends ContentProvider {
  public static final String AUTHORITY = "com.saqr.maydan.share";
  public static final String APK_NAME = "maydan-saqr.apk";

  @Override public boolean onCreate() { return true; }

  @Override public Cursor query(Uri uri, String[] projection, String sel, String[] selArgs, String sort) {
    String[] cols = (projection != null && projection.length > 0) ? projection
        : new String[] { OpenableColumns.DISPLAY_NAME, OpenableColumns.SIZE };
    MatrixCursor c = new MatrixCursor(cols, 1);
    Object[] row = new Object[cols.length];
    File f = apk();
    for (int i = 0; i < cols.length; i++) {
      if (OpenableColumns.DISPLAY_NAME.equals(cols[i])) row[i] = APK_NAME;
      else if (OpenableColumns.SIZE.equals(cols[i])) row[i] = Long.valueOf(f.length());
      else row[i] = null;
    }
    c.addRow(row);
    return c;
  }

  @Override public String getType(Uri uri) { return "application/vnd.android.package-archive"; }

  @Override public ParcelFileDescriptor openFile(Uri uri, String mode) throws FileNotFoundException {
    return ParcelFileDescriptor.open(apk(), ParcelFileDescriptor.MODE_READ_ONLY);
  }

  @Override public Uri insert(Uri uri, ContentValues v) { return null; }
  @Override public int delete(Uri uri, String s, String[] a) { return 0; }
  @Override public int update(Uri uri, ContentValues v, String s, String[] a) { return 0; }

  private File apk() { return new File(getContext().getApplicationInfo().sourceDir); }
}
