// MoSave website script (jQuery)
// Runs once the page has loaded.

$(document).ready(function() {

  // Turns a number into dollars, like 1234.5 -> "$1,235"
  function formatMoney(amount) {
    return '$' + Math.round(amount).toLocaleString();
  }


  /* ---------- What-if simulator (home page) ---------- */

  function runSimulator() {
    // Read the numbers from the inputs
    var income = Number($('#sim-income').val());
    var rent = Number($('#sim-rent').val());
    var other = Number($('#sim-other').val());
    var savings = Number($('#sim-savings').val());
    var goal = Number($('#sim-goal').val());
    var scenario = $('#sim-scenario').val();

    // Array of balances: [0] is today, [1] to [6] are months 1 to 6
    var balances = [savings];
    var balance = savings;

    for (var month = 1; month <= 6; month++) {
      var monthIncome = income;
      var monthRent = rent;

      // Change this month's numbers based on the scenario
      if (scenario == 'rent') {
        monthRent = rent * 1.12;
      }
      if (scenario == 'job' && month <= 2) {
        monthIncome = income * 0.4;
      }
      if (scenario == 'gig' && month >= 3) {
        monthIncome = income * 1.15;
      }

      // What's left after rent and other costs goes to savings
      var leftOver = monthIncome - monthRent - other;
      if (leftOver < 0) {
        leftOver = 0;
      }
      if (scenario == 'medical' && month == 2) {
        leftOver = leftOver - 350;
      }

      balance = balance + leftOver;
      balances.push(balance);
    }

    // Find the tallest value so every bar fits in the chart
    var tallest = goal;
    for (var i = 0; i < balances.length; i++) {
      if (balances[i] > tallest) {
        tallest = balances[i];
      }
    }

    // Animate each bar to its new height and update its label
    for (var j = 0; j < balances.length; j++) {
      var height = (balances[j] / tallest) * 100;
      $('#bar' + j).stop().animate({ height: height + '%' }, 600);
      $('#val' + j).text(formatMoney(balances[j]));

      // Green once the goal is reached, blue before that
      if (balances[j] >= goal) {
        $('#bar' + j).css('background-color', '#00B894');
      } else {
        $('#bar' + j).css('background-color', '#1E90FF');
      }
    }

    // Move the dashed goal line
    var goalHeight = (goal / tallest) * 100;
    $('#goal-line').stop().animate({ bottom: goalHeight + '%' }, 600);
    $('#goal-label').text('Goal ' + formatMoney(goal));

    // Write the result under the chart
    var finalBalance = balances[6];

    if (finalBalance >= goal) {
      $('#sim-headline').text("You're on track. You'd have about " + formatMoney(finalBalance) + ' in six months.');
      $('#sim-tip').text('Mo would suggest putting the extra toward an emergency cushion.');
    } else {
      var gap = goal - finalBalance;
      var perWeek = Math.ceil(gap / 26);
      $('#sim-headline').text("You'd fall short by about " + formatMoney(gap) + ', ending near ' + formatMoney(finalBalance) + '.');
      $('#sim-tip').text('Setting aside an extra ' + formatMoney(perWeek) + ' a week would close the gap.');
    }
  }

  // Only run on the page that has the simulator
  if ($('#sim-button').length > 0) {
    runSimulator();

    // Run when the button is clicked
    $('#sim-button').click(function() {
      runSimulator();
    });

    // Update live while typing in any number box
    $('.sim-form input').keyup(function() {
      runSimulator();
    });

    // Update when a different scenario is picked
    $('#sim-scenario').change(function() {
      runSimulator();
    });
  }


  /* ---------- Chat with Mo (features page) ---------- */

  // Object holding each question and Mo's answer
  var moReplies = {
    groceries: {
      question: 'Why are groceries up?',
      answer: "Groceries ran about 25% over plan in September. The biggest trip was $185.40 at Trader Joe's. Try planning three dinners before you shop. Want the 4-minute Grocery Gameplan quiz?"
    },
    goal: {
      question: 'Are we on track for the emergency fund?',
      answer: 'Independence House has $840 of its $1,500 emergency fund. You saved $435 in September, so putting $220 a month toward the fund gets you there in about 3 months.'
    },
    rule: {
      question: "What's the 50/30/20 rule?",
      answer: "Split take-home pay three ways: 50% for needs, 30% for wants, 20% for savings. On $2,200 a month, that's $1,100, $660 and $440."
    }
  };

  // Show the question, then fade in Mo's answer
  function askMo(topic) {
    $('#chat-question').text(moReplies[topic].question).show();
    $('#chat-answer').hide().text(moReplies[topic].answer).fadeIn(700);
  }

  $('#ask-groceries').click(function() {
    askMo('groceries');
  });

  $('#ask-goal').click(function() {
    askMo('goal');
  });

  $('#ask-rule').click(function() {
    askMo('rule');
  });


  /* ---------- Quiz (features page) ---------- */

  // Wrong answers turn red
  $('#quiz-a, #quiz-c').click(function() {
    $(this).css({ 'border-color': '#B3261E', 'background-color': '#FCEBEA' });
    $('#quiz-feedback').text('Not quite. That can help a little, but try another answer.');
  });

  // The right answer turns green and raises the score
  $('#quiz-b').click(function() {
    $(this).css({ 'border-color': '#00785F', 'background-color': '#E3F6F0' });
    $('#quiz-feedback').text("Correct! A plan stops impulse buys, and that's where most grocery money goes. +12 Financial IQ.");
    $('#iq-score').hide().text('724').fadeIn(800);
  });


  /* ---------- FAQ (about page) ---------- */

  // Clicking a question slides its answer open or closed
  $('.faq-question').click(function() {
    $(this).next('.faq-answer').slideToggle(300);
    $(this).toggleClass('open');
  });


  /* ---------- Contact form (about page) ---------- */

  $('#contact-button').click(function() {
    var name = $('#contact-name').val();
    var email = $('#contact-email').val();

    if (name == '') {
      $('#form-message').text('Please enter your name.').css('color', '#B3261E');
    } else if (email.indexOf('@') == -1 || email.indexOf('.') == -1) {
      $('#form-message').text('Please enter a valid email address, like name@example.com.').css('color', '#B3261E');
    } else {
      $('#form-message').text('Thanks, ' + name + '! Early access opens soon.').css('color', '#00785F');

      // Clear the form
      $('#contact-name').val('');
      $('#contact-email').val('');
      $('#contact-message').val('');
    }
  });

});
