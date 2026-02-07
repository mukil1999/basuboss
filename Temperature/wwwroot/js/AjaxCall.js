function Calculatefarenheit() {
    var centi = $("#celcius").val();

    $.ajax({
        type: 'POST',
        url: '/Temp/checking',
        data: { celcius: centi },
        success: function (res) {
            if (res.success) {
                $("#errorMessage").text("");


                if ($("#resultTable").length == 0) {

                    const tableHtml = `
                    <table class = "table table-bordered table-striped mt-3" id="resultTable">

                    <thead>
                    <tr>
                    <th>Celcius</th>
                    <th>Farenheit</th>
                    <th>DateTime</th>
                    </tr>
                    </thead>

                    <tbody></tbody>
                    </table>
                    
                    `;
                    // Append the table after the form
                    $("#tempForm").after(tableHtml);


                }

                const newRow = `
                <tr>
                <td>${res.celcius}</td>
                <td>${res.farenheit}</td>
                <td>${res.date}</td>
                </tr>
                
                `;
                $("#resultTable tbody").append(newRow);

                $(document).ready(function () {

                    $("tr").click(function () {

                        $(this).hide();

                    });

                });

               

            }


            else {
               
                $("#errorMessage").text(res.error);
            }

        },
        error: function () {
            $("#errorMessage").text("An unexpected error occurred.");
        }
    });
}


