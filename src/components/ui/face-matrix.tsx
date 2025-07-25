"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { DollarSign } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export function FareMatrix({
  stops,
  fares,
}: {
  stops: { name: string }[];
  fares: number[][];
}) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <DollarSign className="w-5 h-5" />
          Fare Matrix
        </CardTitle>
        <CardDescription>Fare costs between different stops</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th className="text-left p-2 font-medium">From / To</th>
                {stops.map((_, index) => (
                  <th key={index} className="text-center p-2 font-medium">
                    Stop {index + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {fares.map((row, fromIdx) => (
                <tr key={fromIdx} className="border-t">
                  <td className="p-2 font-medium">Stop {fromIdx + 1}</td>
                  {row.map((fare, toIdx) => (
                    <td key={toIdx} className="text-center p-2">
                      {fare === 0 ? (
                        <span className="text-muted-foreground">-</span>
                      ) : (
                        <Badge variant="outline">${fare}</Badge>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
