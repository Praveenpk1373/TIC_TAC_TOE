package com.game.TIC_TAC_Toe.controller;

import org.springframework.web.bind.annotation.*;
import java.util.List;

import com.game.TIC_TAC_Toe.model.GameResult;
import com.game.TIC_TAC_Toe.repository.GameRepository;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/game")
public class GameController {

    private final GameRepository repo;

    public GameController(GameRepository repo) {
        this.repo = repo;
    }

    @PostMapping("/save")
    public GameResult save(@RequestBody GameResult result) {
       System.out.println(result);
        return repo.save(result);
    }

    @GetMapping("/all")
    public List<GameResult> getAll() {
        return repo.findAllByOrderByIdDesc();
    }
}