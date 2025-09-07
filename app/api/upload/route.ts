import { NextRequest, NextResponse } from "next/server";
import * as XLSX from "xlsx";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File;

    if (!file) {
      return NextResponse.json({ error: "No file uploaded" }, { status: 400 });
    }

    // Read the Excel file
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer);
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];

    // Convert to JSON
    const jsonData = XLSX.utils.sheet_to_json(worksheet);

    // Process the data to match our visualization format
    const processedData = jsonData.map((row: any) => ({
      depth: row.DEPTH,
      rockComposition: {
        SH: row["%SH"] || 0,
        SS: row["%SS"] || 0,
        LS: row["%LS"] || 0,
        LB: 0, // Not in the data, keeping for compatibility
        DOL: row["%DOL"] || 0,
        ANH: row["%ANH"] || 0,
        Coal: row["%Coal"] || 0,
        Salt: row["%Salt"] || 0,
      },
      DT: row.DT || 0,
      GR: row.GR || 0,
    }));

    return NextResponse.json({
      success: true,
      data: processedData,
      message: "File uploaded and processed successfully",
    });
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json(
      { error: "Failed to process file" },
      { status: 500 }
    );
  }
}
