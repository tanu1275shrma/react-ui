import React from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";

function DownloadPDF() {
  const makePDF = () => {
    const doc = new jsPDF();

    doc.text("DataTable", 14, 10);

    doc.autoTable({
      head: [["ID", "Name", "Email"]],
      body: [
        [1, "Tania Sharma", "tania@example.com"],
        [2, "Aryan Sharma", "aryan@example.com"],
        [3, "Rahul Kumar", "rahul@example.com"],
      ],
      theme: "grid",
    });

    doc.save("datatable.pdf");
  };
}

export default DownloadPDF;
