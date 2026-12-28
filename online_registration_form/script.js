$(function () {
  const $form = $('#registrationForm');
  const $message = $('#message');
  const $submit = $('#submitBtn');

  // Prevent selecting a future date of birth.
  $('#dob').attr('max', new Date().toISOString().split('T')[0]);

  // Allow digits only in the phone field.
  $('#phone').on('input', function () {
    this.value = this.value.replace(/\D/g, '').slice(0, 10);
  });

  $form.on('submit', function (event) {
    event.preventDefault();
    $message.removeClass('error success').hide().text('');

    if (!this.checkValidity()) {
      this.reportValidity();
      return;
    }

    $submit.prop('disabled', true).text('Submitting...');
    $.ajax({
      url: '/api/submit.php',
      method: 'POST',
      data: $form.serialize(),
      dataType: 'json'
    }).done(function (response) {
      if (response.success) {
        renderApplication(response.data);
        $('#result').prop('hidden', false);
        $('html, body').animate({ scrollTop: $('#result').offset().top - 20 }, 350);
        $form.closest('.form-card').slideUp(250);
      } else {
        showError(response.message || 'Unable to submit the application.');
      }
    }).fail(function (xhr) {
      const response = xhr.responseJSON;
      showError(response && response.message ? response.message : 'Something went wrong. Please check that PHP is running and try again.');
    }).always(function () {
      $submit.prop('disabled', false).html('Submit application <span aria-hidden="true">→</span>');
    });
  });

  function showError(message) {
    $message.text(message).addClass('error').show();
    $('html, body').animate({ scrollTop: $('.form-card').offset().top - 15 }, 250);
  }

  function renderApplication(data) {
    const labels = {
      full_name: 'Full name', dob: 'Date of birth', email: 'Email address',
      phone: 'Phone number', gender: 'Gender', course: 'Course / program',
      address: 'Address', qualification: 'Highest qualification',
      year: 'Year of passing', comments: 'Additional information'
    };
    const wide = ['address', 'comments'];
    const $details = $('#resultDetails').empty();

    $.each(labels, function (key, label) {
      const value = data[key] && String(data[key]).trim() ? data[key] : 'Not provided';
      $('<div>').addClass('detail' + (wide.includes(key) ? ' full' : ''))
        .append($('<span>').addClass('detail-label').text(label))
        .append($('<div>').addClass('detail-value').text(value))
        .appendTo($details);
    });
  }

  $('#newApplication').on('click', function () {
    $form[0].reset();
    $('#result').prop('hidden', true);
    $('.form-card').show();
    $('html, body').animate({ scrollTop: 0 }, 300);
  });
});
