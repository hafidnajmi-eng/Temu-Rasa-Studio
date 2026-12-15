/**
 * Temu Rasa Studio | Google Apps Script Backend API (Code.gs)
 * Database: 6-tab Google Spreadsheet
 * Tabs: Services, Baker, Bookings, Customers, Reviews, Settings
 */

const WIB_TIMEZONE = "GMT+7";
const TIME_SLOTS_ALL = [
  "10:00", "10:30", "11:00", "11:30", "12:00", "12:30",
  "13:00", "13:30", "14:00", "14:30", "15:00", "15:30",
  "16:00", "16:30", "17:00", "17:30", "18:00", "18:30",
  "19:00", "19:30", "20:00", "20:30"
];

/* ============================================================
   ONE-CLICK DATABASE INITIALIZER (Run once from Apps Script)
   ============================================================ */
function setupDatabase() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  const schemas = {
    Services: {
      headers: ["code", "name", "duration_min", "price", "category", "active"],
      rows: [
        ["S01", "Express Cupcake Decorating", 30, 75000, "Pastry", true],
        ["S02", "Japanese Strawberry Shortcake", 60, 165000, "Pastry", true],
        ["S03", "Matcha Roll Cake Workshop", 60, 150000, "Pastry", true],
        ["S04", "Artisan Sourdough & Milk Bun Bake", 60, 145000, "Bread", true],
        ["S05", "Butter Croissant Rolling & Bake", 90, 185000, "Bread", true],
        ["S06", "Homemade Chicken Ramen & Gyoza", 90, 175000, "Cooking", true],
        ["S07", "Japanese Curry Katsu & Bento Set", 60, 140000, "Cooking", true],
        ["S08", "Klepon Cake & Pandan Latte Workshop", 45, 120000, "Dessert", true],
        ["S09", "Vegan Oat Cookies & Energy Bowl", 45, 115000, "Healthy", true],
        ["S10", "Bestie / Couple Cake + Ramen Combo (S02 + S06)", 90, 295000, "Package", true]
      ]
    },
    Baker: {
      headers: ["baker_id", "name", "specialty", "photo_url", "active"],
      rows: [
        ["B01", "Chef Hafid", "Japanese Pastry & Cake Specialist", "assets/chef-hafid.webp", true],
        ["B02", "Chef Amanda", "Artisan Bread & Croissant Specialist", "assets/chef-amanda.webp", true],
        ["B03", "Chef Fathur", "Savory Ramen & Bento Specialist", "assets/chef-fathur.webp", true],
        ["B04", "Chef Andra", "Indonesian Modern Dessert & Beverage Specialist", "assets/chef-andra.webp", true],
        ["B05", "Chef Anna", "Healthy Meal Prep & Vegan Baking Specialist", "assets/chef-anna.webp", true]
      ]
    },
    Bookings: {
      headers: [
        "booking_id", "created_at", "date", "start_time", "end_time",
        "barber_id", "service_code", "customer_name", "wa_number",
        "price", "status", "notes"
      ],
      rows: []
    },
    Customers: {
      headers: ["wa_number", "name", "total_visits", "stamps", "joined_date"],
      rows: []
    },
    Reviews: {
      headers: ["review_id", "booking_id", "wa_number", "barber_id", "rating", "comment", "date"],
      rows: []
    },
    Settings: {
      headers: ["key", "value"],
      rows: [
        ["open_time", "10:00"],
        ["close_time", "21:00"],
        ["day_off", "Monday"],
        ["slot_minutes", 30],
        ["admin_pin", "1234"],
        ["admin_wa", "6282118219225"]
      ]
    }
  };

  Object.keys(schemas).forEach(function (name) {
    let sheet = ss.getSheetByName(name);
    if (!sheet) {
      sheet = ss.insertSheet(name);
    }
    const spec = schemas[name];
    if (sheet.getLastRow() === 0) {
      sheet.getRange(1, 1, 1, spec.headers.length).setValues([spec.headers]);
      sheet.getRange(1, 1, 1, spec.headers.length)
        .setFontWeight("bold")
        .setBackground("#FAF7F2")
        .setFontColor("#2C2420");
      sheet.setFrozenRows(1);

      if (spec.rows.length > 0) {
        sheet.getRange(2, 1, spec.rows.length, spec.headers.length).setValues(spec.rows);
      }
    }
  });

  return "Temu Rasa Studio 6-tab database initialized successfully.";
}

/* ============================================================
   HTTP ENTRY POINTS
   ============================================================ */
function doGet(e) {
  try {
    const params = (e && e.parameter) ? e.parameter : {};
    const action = params.action || "";

    if (action === "getServices") return jsonOk(handleGetServices());
    if (action === "getBarbers") return jsonOk(handleGetBarbers());
    if (action === "getSlots") return jsonOk(handleGetSlots(params));
    if (action === "getLoyalty") return jsonOk(handleGetLoyalty(params));
    if (action === "getReviews") return jsonOk(handleGetReviews());

    return jsonError("Unknown GET action: " + action);
  } catch (err) {
    return jsonError(err.message || String(err));
  }
}

function doPost(e) {
  try {
    if (!e || !e.postData || !e.postData.contents) {
      return jsonError("Empty POST payload.");
    }
    const payload = JSON.parse(e.postData.contents);
    const action = payload.action || "";

    if (action === "createBooking") return jsonOk(handleCreateBooking(payload));
    if (action === "createReview") return jsonOk(handleCreateReview(payload));
    if (action === "adminLogin") return jsonOk(handleAdminLogin(payload));
    if (action === "getAdminBookings") return jsonOk(handleGetAdminBookings(payload));
    if (action === "updateStatus") return jsonOk(handleUpdateStatus(payload));
    if (action === "getReport") return jsonOk(handleGetReport(payload));

    return jsonError("Unknown POST action: " + action);
  } catch (err) {
    return jsonError(err.message || String(err));
  }
}

/* ============================================================
   GET HANDLERS
   ============================================================ */
function handleGetServices() {
  const rows = readTable("Services");
  return rows.filter(function (r) {
    return r.active === true || String(r.active).toLowerCase() === "true";
  }).map(function (r) {
    return {
      code: String(r.code),
      name: String(r.name),
      duration_min: Number(r.duration_min),
      price: Number(r.price),
      category: String(r.category),
      active: true
    };
  });
}

function handleGetBarbers() {
  const bakers = readTable("Baker").filter(function (r) {
    return r.active === true || String(r.active).toLowerCase() === "true";
  });
  const reviews = readTable("Reviews");

  return bakers.map(function (b) {
    const id = String(b.baker_id);
    const chefRevs = reviews.filter(function (rev) { return String(rev.barber_id) === id; });
    const avg = chefRevs.length > 0
      ? Number((chefRevs.reduce(function (s, r) { return s + Number(r.rating || 0); }, 0) / chefRevs.length).toFixed(1))
      : 4.9;
    return {
      baker_id: id,
      name: String(b.name),
      specialty: String(b.specialty),
      photo_url: String(b.photo_url),
      active: true,
      rating: avg,
      review_count: chefRevs.length
    };
  });
}

function handleGetReviews() {
  const reviews = readTable("Reviews");
  const bookings = readTable("Bookings");
  const bookingMap = {};
  bookings.forEach(function (b) { bookingMap[String(b.booking_id)] = b; });

  return reviews.slice().reverse().map(function (r) {
    const b = bookingMap[String(r.booking_id)] || {};
    return {
      review_id: String(r.review_id),
      booking_id: String(r.booking_id),
      wa_number: String(r.wa_number),
      customer_name: b.customer_name ? String(b.customer_name) : "Studio Member",
      barber_id: String(r.barber_id),
      service_code: b.service_code ? String(b.service_code) : "",
      rating: Number(r.rating),
      comment: String(r.comment),
      date: formatSheetDate(r.date)
    };
  });
}

function handleGetSlots(params) {
  const dateStr = String(params.date || "").trim();
  const barberId = String(params.barber_id || "ANY").trim();
  const durationMin = Number(params.duration_min || 30);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
    throw new Error("Invalid date format. Expected YYYY-MM-DD.");
  }

  if (isMondayYMD(dateStr)) {
    return {
      date: dateStr,
      barber_id: barberId,
      duration_min: durationMin,
      closed: true,
      slots: TIME_SLOTS_ALL.map(function (t) {
        return { time: t, available: false, fitsBeforeClose: false };
      })
    };
  }

  const needed = Math.max(1, Math.ceil(durationMin / 30));
  const bakers = handleGetBarbers();
  const chefIds = (!barberId || barberId === "ANY")
    ? bakers.map(function (b) { return b.baker_id; })
    : [barberId];

  const dayBookings = readTable("Bookings").filter(function (b) {
    return formatSheetDate(b.date) === dateStr && String(b.status) !== "Cancelled";
  });

  const nowWib = getWibNowInfo();
  const isToday = dateStr === nowWib.ymd;

  function isChefBusyAtSlot(cid, slotIdx) {
    const slotStart = timeToMinutes(TIME_SLOTS_ALL[slotIdx]);
    const slotEnd = slotStart + 30;
    return dayBookings.some(function (b) {
      if (String(b.barber_id) !== cid) return false;
      const bStart = timeToMinutes(formatSheetTime(b.start_time));
      const bEnd = timeToMinutes(formatSheetTime(b.end_time));
      return slotStart < bEnd && slotEnd > bStart;
    });
  }

  const slots = TIME_SLOTS_ALL.map(function (time, idx) {
    const fitsBeforeClose = idx + needed <= TIME_SLOTS_ALL.length;
    const isPastToday = isToday && timeToMinutes(time) <= nowWib.minutes;
    let available = false;

    if (fitsBeforeClose && !isPastToday) {
      available = chefIds.some(function (cid) {
        for (let k = 0; k < needed; k++) {
          if (isChefBusyAtSlot(cid, idx + k)) return false;
        }
        return true;
      });
    }

    return {
      time: time,
      available: available,
      fitsBeforeClose: fitsBeforeClose
    };
  });

  return {
    date: dateStr,
    barber_id: barberId,
    duration_min: durationMin,
    slots: slots
  };
}

function handleGetLoyalty(params) {
  const normWa = normalizeWA(params.wa_number);
  if (normWa.length < 10) {
    throw new Error("Please enter a valid WhatsApp number.");
  }

  const customers = readTable("Customers");
  const bookings = readTable("Bookings");
  const reviews = readTable("Reviews");

  const reviewByBooking = {};
  reviews.forEach(function (r) {
    reviewByBooking[String(r.booking_id)] = {
      review_id: String(r.review_id),
      rating: Number(r.rating),
      comment: String(r.comment),
      date: formatSheetDate(r.date)
    };
  });

  const userBookings = bookings.filter(function (b) {
    return normalizeWA(b.wa_number) === normWa;
  }).reverse().map(function (b) {
    const bid = String(b.booking_id);
    const rev = reviewByBooking[bid] || null;
    return {
      booking_id: bid,
      created_at: String(b.created_at),
      date: formatSheetDate(b.date),
      start_time: formatSheetTime(b.start_time),
      end_time: formatSheetTime(b.end_time),
      barber_id: String(b.barber_id),
      service_code: String(b.service_code),
      customer_name: String(b.customer_name),
      wa_number: normWa,
      price: Number(b.price),
      status: String(b.status),
      notes: String(b.notes || ""),
      reviewed: Boolean(rev),
      review: rev
    };
  });

  const actualDoneCount = userBookings.filter(function (b) {
    return b.status === "Done";
  }).length;

  const custRow = customers.find(function (c) {
    return normalizeWA(c.wa_number) === normWa;
  });

  const customer = (custRow || userBookings.length > 0) ? {
    wa_number: normWa,
    name: custRow ? String(custRow.name) : userBookings[0].customer_name,
    total_visits: actualDoneCount,
    stamps: Math.min(10, actualDoneCount),
    joined_date: custRow ? formatSheetDate(custRow.joined_date) : userBookings[userBookings.length - 1].date
  } : null;

  return { customer: customer, bookings: userBookings };
}

/* ============================================================
   POST HANDLERS
   ============================================================ */
function handleCreateBooking(payload) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const dateStr = String(payload.date || "").trim();
    const startTime = String(payload.start_time || "").trim();
    const requestedBarber = String(payload.barber_id || "ANY").trim();
    const serviceCode = String(payload.service_code || "").trim();
    const customerName = String(payload.customer_name || "").trim();
    const normWa = normalizeWA(payload.wa_number);
    const notes = String(payload.notes || "").trim();

    if (!customerName) throw new Error("Customer name is required.");
    if (normWa.length < 10) throw new Error("Please enter a valid Indonesian WhatsApp number.");
    if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) throw new Error("Invalid date format.");
    if (isMondayYMD(dateStr)) throw new Error("Studio is closed every Monday for deep kitchen sanitization.");

    const nowWib = getWibNowInfo();
    if (dateStr < nowWib.ymd) throw new Error("Cannot book a past date.");
    if (dateStr === nowWib.ymd && timeToMinutes(startTime) <= nowWib.minutes) {
      throw new Error("Cannot book a past time slot in WIB.");
    }

    const services = handleGetServices();
    const service = services.find(function (s) { return s.code === serviceCode; });
    if (!service) throw new Error("Selected workshop not found.");

    const needed = Math.max(1, Math.ceil(service.duration_min / 30));
    const startIdx = TIME_SLOTS_ALL.indexOf(startTime);
    if (startIdx < 0 || startIdx + needed > TIME_SLOTS_ALL.length) {
      throw new Error("Selected time extends past 21:00 WIB closing hours.");
    }

    const endTime = minutesToTime(timeToMinutes(startTime) + needed * 30);
    const reqStart = timeToMinutes(startTime);
    const reqEnd = timeToMinutes(endTime);

    const allBookings = readTable("Bookings");
    const dayBookings = allBookings.filter(function (b) {
      return formatSheetDate(b.date) === dateStr && String(b.status) !== "Cancelled";
    });

    function isChefFree(cid) {
      return !dayBookings.some(function (b) {
        if (String(b.barber_id) !== cid) return false;
        const bStart = timeToMinutes(formatSheetTime(b.start_time));
        const bEnd = timeToMinutes(formatSheetTime(b.end_time));
        return reqStart < bEnd && reqEnd > bStart;
      });
    }

    const bakers = handleGetBarbers();
    let assignedChef = requestedBarber;

    if (!assignedChef || assignedChef === "ANY") {
      const candidates = bakers.map(function (b) { return b.baker_id; }).filter(isChefFree);
      if (candidates.length === 0) {
        throw new Error("No resident chef is available for those consecutive slots.");
      }
      candidates.sort(function (a, b) {
        const countA = dayBookings.filter(function (x) { return String(x.barber_id) === a; }).length;
        const countB = dayBookings.filter(function (x) { return String(x.barber_id) === b; }).length;
        return countA - countB;
      });
      assignedChef = candidates[0];
    } else if (!isChefFree(assignedChef)) {
      throw new Error("Selected instructor is already booked for those consecutive slots.");
    }

    const seq = String(allBookings.length + 1).padStart(3, "0");
    const bookingId = "BK-" + dateStr.replace(/-/g, "") + "-" + seq;
    const createdAt = Utilities.formatDate(new Date(), WIB_TIMEZONE, "yyyy-MM-dd HH:mm");

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const bookingsSheet = ss.getSheetByName("Bookings");
    // Prefix date, times, and wa_number with "'" so Google Sheets stores them as exact plain text
    bookingsSheet.appendRow([
      bookingId, "'" + createdAt, "'" + dateStr, "'" + startTime, "'" + endTime,
      assignedChef, service.code, customerName, "'" + normWa,
      service.price, "Pending", notes
    ]);

    // Ensure customer exists in Customers tab
    const custSheet = ss.getSheetByName("Customers");
    const custRows = readTable("Customers");
    const existingCust = custRows.find(function (c) { return normalizeWA(c.wa_number) === normWa; });
    if (!existingCust) {
      custSheet.appendRow(["'" + normWa, customerName, 0, 0, "'" + nowWib.ymd]);
    }

    return {
      booking_id: bookingId,
      created_at: createdAt,
      date: dateStr,
      start_time: startTime,
      end_time: endTime,
      barber_id: assignedChef,
      service_code: service.code,
      customer_name: customerName,
      wa_number: normWa,
      price: service.price,
      status: "Pending",
      notes: notes
    };
  } finally {
    lock.releaseLock();
  }
}

function handleCreateReview(payload) {
  const bookingId = String(payload.booking_id || "").trim();
  const normWa = normalizeWA(payload.wa_number);
  const rating = Number(payload.rating || 0);
  const comment = String(payload.comment || "").trim().slice(0, 200);

  if (rating < 1 || rating > 5) throw new Error("Rating must be between 1 and 5.");
  if (!comment) throw new Error("Please write a short review comment.");

  const bookings = readTable("Bookings");
  const booking = bookings.find(function (b) {
    return String(b.booking_id) === bookingId && normalizeWA(b.wa_number) === normWa;
  });
  if (!booking) throw new Error("Booking not found for this WhatsApp number.");
  if (String(booking.status) !== "Done") {
    throw new Error("Reviews can only be submitted for completed (Done) bookings.");
  }

  const reviews = readTable("Reviews");
  const already = reviews.some(function (r) { return String(r.booking_id) === bookingId; });
  if (already) throw new Error("This booking has already been reviewed.");

  const reviewId = "REV-" + String(reviews.length + 1).padStart(3, "0");
  const todayYmd = getWibNowInfo().ymd;
  const barberId = String(payload.barber_id || booking.barber_id);

  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName("Reviews");
  sheet.appendRow([reviewId, bookingId, normWa, barberId, rating, comment, todayYmd]);

  return {
    review_id: reviewId,
    booking_id: bookingId,
    wa_number: normWa,
    barber_id: barberId,
    rating: rating,
    comment: comment,
    date: todayYmd
  };
}

function handleAdminLogin(payload) {
  verifyAdminPin(payload.pin);
  return { authenticated: true };
}

function handleGetAdminBookings(payload) {
  verifyAdminPin(payload.pin);
  const rows = readTable("Bookings").reverse().map(function (b) {
    return {
      booking_id: String(b.booking_id),
      created_at: String(b.created_at),
      date: formatSheetDate(b.date),
      start_time: formatSheetTime(b.start_time),
      end_time: formatSheetTime(b.end_time),
      barber_id: String(b.barber_id),
      service_code: String(b.service_code),
      customer_name: String(b.customer_name),
      wa_number: normalizeWA(b.wa_number),
      price: Number(b.price),
      status: String(b.status),
      notes: String(b.notes || "")
    };
  });
  return { bookings: rows };
}

function handleUpdateStatus(payload) {
  verifyAdminPin(payload.pin);
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);

  try {
    const bookingId = String(payload.booking_id || "").trim();
    const newStatus = String(payload.status || "").trim();
    const allowed = ["Pending", "Confirmed", "Done", "Cancelled"];
    if (allowed.indexOf(newStatus) === -1) throw new Error("Invalid status value.");

    const ss = SpreadsheetApp.getActiveSpreadsheet();
    const bSheet = ss.getSheetByName("Bookings");
    const bData = bSheet.getDataRange().getValues();
    const headers = bData[0];
    const idCol = headers.indexOf("booking_id");
    const statusCol = headers.indexOf("status");
    const waCol = headers.indexOf("wa_number");
    const nameCol = headers.indexOf("customer_name");

    let targetRowIdx = -1;
    for (let i = 1; i < bData.length; i++) {
      if (String(bData[i][idCol]) === bookingId) {
        targetRowIdx = i;
        break;
      }
    }
    if (targetRowIdx === -1) throw new Error("Booking not found: " + bookingId);

    const prevStatus = String(bData[targetRowIdx][statusCol]);
    bSheet.getRange(targetRowIdx + 1, statusCol + 1).setValue(newStatus);
    bData[targetRowIdx][statusCol] = newStatus;

    // Recalculate exact Done count from Bookings (source of truth) so toggling Done <-> Confirmed never duplicates stamps
    const normWa = normalizeWA(bData[targetRowIdx][waCol]);
    const custName = String(bData[targetRowIdx][nameCol]);
    let actualDoneCount = 0;
    for (let k = 1; k < bData.length; k++) {
      if (normalizeWA(bData[k][waCol]) === normWa && String(bData[k][statusCol]) === "Done") {
        actualDoneCount += 1;
      }
    }

    const newStamps = Math.min(10, actualDoneCount);
    const stampAdded = prevStatus !== "Done" && newStatus === "Done";
    const stampRemoved = prevStatus === "Done" && newStatus !== "Done";
    const reward = stampAdded && newStamps === 10;

    const cSheet = ss.getSheetByName("Customers");
    const cData = cSheet.getDataRange().getValues();
    const cHeaders = cData[0];
    const cWaCol = cHeaders.indexOf("wa_number");
    const cVisitsCol = cHeaders.indexOf("total_visits");
    const cStampsCol = cHeaders.indexOf("stamps");

    let custRowIdx = -1;
    for (let j = 1; j < cData.length; j++) {
      if (normalizeWA(cData[j][cWaCol]) === normWa) {
        custRowIdx = j;
        break;
      }
    }

    if (custRowIdx === -1) {
      cSheet.appendRow(["'" + normWa, custName, actualDoneCount, newStamps, "'" + getWibNowInfo().ymd]);
    } else {
      cSheet.getRange(custRowIdx + 1, cVisitsCol + 1).setValue(actualDoneCount);
      cSheet.getRange(custRowIdx + 1, cStampsCol + 1).setValue(newStamps);
    }

    return {
      booking_id: bookingId,
      status: newStatus,
      stampAdded: stampAdded,
      stampRemoved: stampRemoved,
      reward: reward,
      stamps: newStamps
    };
  } finally {
    lock.releaseLock();
  }
}

function handleGetReport(payload) {
  verifyAdminPin(payload.pin);
  const month = String(payload.month || getWibNowInfo().ymd.slice(0, 7)).trim();

  const allBookings = readTable("Bookings").map(function (b) {
    return {
      date: formatSheetDate(b.date),
      barber_id: String(b.barber_id),
      service_code: String(b.service_code),
      wa_number: normalizeWA(b.wa_number),
      price: Number(b.price || 0),
      status: String(b.status)
    };
  });

  const monthBookings = allBookings.filter(function (b) {
    return b.date.indexOf(month) === 0;
  });
  const doneBookings = monthBookings.filter(function (b) { return b.status === "Done"; });
  const cancelledBookings = monthBookings.filter(function (b) { return b.status === "Cancelled"; });

  const revenue = doneBookings.reduce(function (s, b) { return s + b.price; }, 0);
  const cancellationRate = monthBookings.length > 0
    ? Number(((cancelledBookings.length / monthBookings.length) * 100).toFixed(1))
    : 0;

  const memberSet = {};
  monthBookings.forEach(function (b) { memberSet[b.wa_number] = true; });
  const activeMembers = Object.keys(memberSet).length;

  const dailyMap = {};
  doneBookings.forEach(function (b) {
    dailyMap[b.date] = (dailyMap[b.date] || 0) + b.price;
  });
  const dailyTrend = Object.keys(dailyMap).sort().map(function (d) {
    return { date: d, revenue: dailyMap[d] };
  });

  const services = handleGetServices();
  const classMap = {};
  doneBookings.forEach(function (b) {
    if (!classMap[b.service_code]) {
      classMap[b.service_code] = { code: b.service_code, count: 0, revenue: 0 };
    }
    classMap[b.service_code].count += 1;
    classMap[b.service_code].revenue += b.price;
  });

  const topClasses = Object.keys(classMap).map(function (k) {
    const item = classMap[k];
    const svc = services.find(function (s) { return s.code === item.code; });
    return {
      code: item.code,
      name: svc ? svc.name : item.code,
      count: item.count,
      revenue: item.revenue
    };
  }).sort(function (a, b) {
    return b.count - a.count || b.revenue - a.revenue;
  }).slice(0, 5);

  const bakers = handleGetBarbers();
  const chefPerformance = bakers.map(function (c) {
    const cDone = doneBookings.filter(function (b) { return b.barber_id === c.baker_id; });
    return {
      baker_id: c.baker_id,
      name: c.name,
      specialty: c.specialty,
      photo_url: c.photo_url,
      completed: cDone.length,
      revenue: cDone.reduce(function (s, b) { return s + b.price; }, 0),
      rating: c.rating
    };
  });

  return {
    month: month,
    revenue: revenue,
    completedCount: doneBookings.length,
    cancellationRate: cancellationRate,
    activeMembers: activeMembers,
    dailyTrend: dailyTrend,
    topClasses: topClasses,
    chefPerformance: chefPerformance
  };
}

/* ============================================================
   UTILITIES
   ============================================================ */
function verifyAdminPin(pin) {
  const settings = getSettingsMap();
  const expected = String(settings.admin_pin || "1234");
  if (String(pin || "").trim() !== expected) {
    throw new Error("Invalid Admin PIN.");
  }
}

function getSettingsMap() {
  const rows = readTable("Settings");
  const map = {};
  rows.forEach(function (r) { map[String(r.key)] = r.value; });
  return map;
}

function readTable(sheetName) {
  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheetByName(sheetName);
  if (!sheet || sheet.getLastRow() < 2) return [];
  const values = sheet.getDataRange().getValues();
  const headers = values[0];
  const out = [];
  for (let i = 1; i < values.length; i++) {
    const obj = {};
    for (let c = 0; c < headers.length; c++) {
      obj[String(headers[c])] = values[i][c];
    }
    out.push(obj);
  }
  return out;
}

function normalizeWA(raw) {
  let digits = String(raw || "").replace(/\D/g, "");
  if (digits.indexOf("08") === 0) digits = "62" + digits.slice(1);
  else if (digits.indexOf("8") === 0) digits = "62" + digits;
  return digits;
}

function getWibNowInfo() {
  const now = new Date();
  const ymd = Utilities.formatDate(now, WIB_TIMEZONE, "yyyy-MM-dd");
  const hm = Utilities.formatDate(now, WIB_TIMEZONE, "HH:mm");
  return { ymd: ymd, hm: hm, minutes: timeToMinutes(hm) };
}

function isMondayYMD(ymd) {
  const parts = ymd.split("-").map(Number);
  const dt = new Date(parts[0], parts[1] - 1, parts[2]);
  return dt.getDay() === 1;
}

function formatSheetDate(val) {
  if (val instanceof Date) {
    return Utilities.formatDate(val, WIB_TIMEZONE, "yyyy-MM-dd");
  }
  return String(val || "").slice(0, 10);
}

function formatSheetTime(val) {
  if (val instanceof Date) {
    return Utilities.formatDate(val, WIB_TIMEZONE, "HH:mm");
  }
  return String(val || "").slice(0, 5);
}

function timeToMinutes(t) {
  const parts = String(t).split(":").map(Number);
  return (parts[0] || 0) * 60 + (parts[1] || 0);
}

function minutesToTime(mins) {
  const h = String(Math.floor(mins / 60)).padStart(2, "0");
  const m = String(mins % 60).padStart(2, "0");
  return h + ":" + m;
}

function jsonOk(data) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: true, data: data }))
    .setMimeType(ContentService.MimeType.JSON);
}

function jsonError(message) {
  return ContentService
    .createTextOutput(JSON.stringify({ ok: false, error: message }))
    .setMimeType(ContentService.MimeType.JSON);
}
