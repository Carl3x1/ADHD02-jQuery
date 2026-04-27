$(document).ready(function() {
    if ($('#page-1').length) {
        const container = $('#paragraph-container');
        for (let i = 1; i <= 20; i++) {
            container.append(`<p class="content-p">Párrafo ${i}: Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.</p>`);
        }

        $('#btn-hide').click(function() {
            $('.content-p').hide();
        });

        $('#btn-show').click(function() {
            $('.content-p').show();
        });

        $('#btn-hide-slow').click(function() {
            $('.content-p').hide('slow');
        });

        $('#btn-show-fast').click(function() {
            $('.content-p').show('fast');
        });

        $('#btn-slide-up').click(function() {
            $('.content-p').slideUp(2000);
        });

        $('#btn-slide-down').click(function() {
            $('.content-p').slideDown(2000);
        });
    }

    if ($('#page-2').length) {
        let studentCount = 4;

        $('#btn-add-row').click(function() {
            const carnet = `2024-000${studentCount}`;
            const nombre = `Estudiante Extra ${studentCount}`;
            const correo = `extra${studentCount}@micorreo.com.gt`;
            
            const newRow = `
                <tr>
                    <td>${carnet}</td>
                    <td>${nombre}</td>
                    <td>${correo}</td>
                </tr>
            `;
            
            $('#student-table tbody').append(newRow);
            studentCount++;
        });

        $('#btn-remove-row').click(function() {
            $('#student-table tbody tr:last').remove();
            if (studentCount > 1) studentCount--;
        });
    }

    if ($('#page-3').length) {
        $('#btn-length').click(function() {
            const name = $('#student-name').val();
            const length = name.length;
            
            $('#result-area').fadeIn();
            $('#result-title').text('Largo del texto');
            $('#result-text').text(`El nombre "${name}" tiene ${length} caracteres.`);
        });

        $('#btn-average').click(function() {
            const n1 = parseFloat($('#grade-1').val()) || 0;
            const n2 = parseFloat($('#grade-2').val()) || 0;
            const n3 = parseFloat($('#grade-3').val()) || 0;
            
            const average = (n1 + n2 + n3) / 3;
            const status = average >= 70 ? 'APROBADO' : 'REPROBADO';
            const statusColor = average >= 70 ? '#4ade80' : '#f87171';

            $('#result-area').fadeIn();
            $('#result-title').text('Promedio y Estado');
            $('#result-text').html(`
                Promedio: <strong>${average.toFixed(2)}</strong><br>
                Estado: <span style="color: ${statusColor}; font-weight: bold;">${status}</span>
            `);
        });
    }
});
