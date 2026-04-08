package com.game.TIC_TAC_Toe.repository;


import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import com.game.TIC_TAC_Toe.model.GameResult;

public interface GameRepository extends JpaRepository<GameResult, Long> {
    List<GameResult> findAllByOrderByIdDesc();
}