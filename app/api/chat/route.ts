import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  console.log(process.env.OPENAI_API_KEY);
  try {
    const { message, selectedWell, wellData } = await request.json();

    if (!message) {
      return NextResponse.json(
        { error: "No message provided" },
        { status: 400 }
      );
    }

    // Check if OpenAI API key is available
    const openaiApiKey = process.env.OPENAI_API_KEY;

    if (openaiApiKey) {
      // Use OpenAI API for more intelligent responses
      try {
        const openaiResponse = await fetch(
          "https://api.openai.com/v1/chat/completions",
          {
            method: "POST",
            headers: {
              Authorization: `Bearer ${openaiApiKey}`,
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              model: process.env.OPENAI_MODEL || "gpt-3.5-turbo",
              messages: [
                {
                  role: "system",
                  content: `You are Drill AI, an expert assistant for well drilling data analysis. You help users understand drilling data including:
                - Rock composition (SH=Shale, SS=Sandstone, LS=Limestone, DOL=Dolomite, ANH=Anhydrite, Coal, Salt)
                - DT (Delta T) - Sonic log measurements in μs/ft
                - GR (Gamma Ray) - Natural gamma radiation in API units
                - Depth analysis and well characteristics
                
                Current well: ${selectedWell || "Not selected"}
                Available data: ${
                  wellData
                    ? `${wellData.length} data points`
                    : "No data uploaded"
                }
                
                Provide helpful, technical explanations about drilling data and well analysis.`,
                },
                {
                  role: "user",
                  content: message,
                },
              ],
              max_tokens: 500,
              temperature: 0.7,
            }),
          }
        );

        if (openaiResponse.ok) {
          const data = await openaiResponse.json();
          return NextResponse.json({
            success: true,
            response: data.choices[0].message.content,
          });
        }
      } catch (openaiError) {
        console.error("OpenAI API error:", openaiError);
        // Fall back to simple responses
      }
    }

    // Fallback: Simple response system when OpenAI is not available
    let response = "";

    if (message.toLowerCase().includes("depth")) {
      response = `Based on the well data, the depth range is from ${
        wellData?.[0]?.depth || "N/A"
      } to ${wellData?.[wellData.length - 1]?.depth || "N/A"} feet.`;
    } else if (
      message.toLowerCase().includes("rock") ||
      message.toLowerCase().includes("composition")
    ) {
      response = `The rock composition varies with depth. The main components are Shale (SH) and Sandstone (SS), with smaller amounts of Limestone (LS), Dolomite (DOL), Anhydrite (ANH), Coal, and Salt.`;
    } else if (
      message.toLowerCase().includes("dt") ||
      message.toLowerCase().includes("sonic")
    ) {
      response = `The DT (Delta T) values range from approximately ${Math.min(
        ...(wellData?.map((d: any) => d.DT) || [0])
      )} to ${Math.max(
        ...(wellData?.map((d: any) => d.DT) || [0])
      )} μs/ft, indicating variations in rock porosity and lithology.`;
    } else if (
      message.toLowerCase().includes("gr") ||
      message.toLowerCase().includes("gamma")
    ) {
      response = `The Gamma Ray (GR) values range from approximately ${Math.min(
        ...(wellData?.map((d: any) => d.GR) || [0])
      )} to ${Math.max(
        ...(wellData?.map((d: any) => d.GR) || [0])
      )} API units, showing changes in clay content and lithology.`;
    } else if (message.toLowerCase().includes("well")) {
      response = `You're currently viewing ${
        selectedWell || "a well"
      }. The data shows drilling parameters and rock composition at various depths. What specific aspect would you like to know more about?`;
    } else {
      response = `I can help you analyze the well data. You can ask me about:
      - Depth ranges and intervals
      - Rock composition and lithology
      - DT (Sonic) log interpretations
      - Gamma Ray (GR) log analysis
      - Well characteristics and drilling parameters
      
      What would you like to know?`;
    }

    return NextResponse.json({
      success: true,
      response: response,
    });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Failed to process chat message" },
      { status: 500 }
    );
  }
}
