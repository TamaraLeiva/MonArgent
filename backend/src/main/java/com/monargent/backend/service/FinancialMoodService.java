package com.monargent.backend.service;

import com.monargent.backend.dto.profile.FinancialMoodResponse;
import java.util.Locale;

public interface FinancialMoodService {

    FinancialMoodResponse getCurrentMonthMood(Locale locale);
}
